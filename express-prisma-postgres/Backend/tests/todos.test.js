import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";

// Tests use stubbed Prisma methods and never connect to PostgreSQL.
process.env.DATABASE_URL = "postgresql://localhost/todo_test";

const { app } = await import("../src/app.js");
const { prisma } = await import("../src/lib/prisma.js");

test("todo API", async (t) => {
  const methods = ["findMany", "create", "update", "delete"];
  const originals = {};
  const database = {};

  for (const method of methods) {
    originals[method] = prisma.todo[method];
    database[method] = t.mock.fn(() => {
      throw new Error(`Unexpected database operation: ${method}`);
    });
    prisma.todo[method] = database[method];
    assert.equal(prisma.todo[method], database[method]);
  }

  t.after(async () => {
    for (const method of methods) {
      prisma.todo[method] = originals[method];
    }
    await prisma.$disconnect();
  });

  const server = app.listen(0, "127.0.0.1");
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  await once(server, "listening");
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  async function request(method, path, body) {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  }

  const todo = { id: 7, title: "Learn Prisma", completed: false };

  await t.test("lists todos using the existing URL and response format", async () => {
    database.findMany.mock.mockImplementation(async () => [todo]);

    assert.deepEqual(await request("GET", "/todos"), {
      status: 200,
      body: { todos: [todo] },
    });
    assert.deepEqual(database.findMany.mock.calls.at(-1).arguments, [
      { orderBy: { id: "asc" } },
    ]);
  });

  await t.test("creates a todo with a trimmed title and ignores extra fields", async () => {
    database.create.mock.mockImplementation(async () => todo);

    assert.deepEqual(await request("POST", "/create", {
      title: "  Learn Prisma  ", id: 99, completed: true,
    }), { status: 201, body: todo });
    assert.deepEqual(database.create.mock.calls.at(-1).arguments, [
      { data: { title: "Learn Prisma" } },
    ]);
  });

  await t.test("rejects invalid creation requests before accessing the database", async () => {
    const calls = database.create.mock.callCount();

    for (const body of [undefined, {}, { title: "  " }, { title: 123 }]) {
      assert.deepEqual(await request("POST", "/create", body), {
        status: 400,
        body: { message: "Title must be a non-empty string." },
      });
    }
    assert.equal(database.create.mock.callCount(), calls);
  });

  await t.test("PATCH accepts false and only changes supplied fields", async () => {
    database.update.mock.mockImplementation(async () => todo);

    assert.deepEqual(await request("PATCH", "/update/7", {
      completed: false, id: 99,
    }), { status: 200, body: todo });
    assert.deepEqual(database.update.mock.calls.at(-1).arguments, [
      { where: { id: 7 }, data: { completed: false } },
    ]);

    await request("PATCH", "/update/7", { title: "  Learn Prisma  " });
    assert.deepEqual(database.update.mock.calls.at(-1).arguments, [
      { where: { id: 7 }, data: { title: "Learn Prisma" } },
    ]);
  });

  await t.test("rejects empty or invalid updates before accessing the database", async () => {
    const calls = database.update.mock.callCount();

    for (const body of [undefined, {}, { title: " " }, { completed: "false" }]) {
      const response = await request("PATCH", "/update/7", body);
      assert.equal(response.status, 400);
    }
    assert.equal(database.update.mock.callCount(), calls);
  });

  await t.test("validates IDs on both PATCH and DELETE routes", async () => {
    const updateCalls = database.update.mock.callCount();
    const deleteCalls = database.delete.mock.callCount();

    for (const id of ["abc", "0", "-1", "1.5", "2147483648"]) {
      for (const [method, path] of [["PATCH", "/update"], ["DELETE", "/delete"]]) {
        assert.deepEqual(await request(method, `${path}/${id}`, {
          completed: true,
        }), {
          status: 400,
          body: { message: "ID must be a positive PostgreSQL integer." },
        });
      }
    }
    assert.equal(database.update.mock.callCount(), updateCalls);
    assert.equal(database.delete.mock.callCount(), deleteCalls);
  });

  await t.test("deletes by ID and preserves the success message", async () => {
    database.delete.mock.mockImplementation(async () => todo);

    assert.deepEqual(await request("DELETE", "/delete/7"), {
      status: 200,
      body: { message: "Todo deleted." },
    });
    assert.deepEqual(database.delete.mock.calls.at(-1).arguments, [
      { where: { id: 7 } },
    ]);
  });

  await t.test("returns 404 when an update or deletion finds no record", async () => {
    const missingTodo = async () => {
      throw Object.assign(new Error("Record not found"), { code: "P2025" });
    };
    database.update.mock.mockImplementation(missingTodo);
    database.delete.mock.mockImplementation(missingTodo);

    assert.deepEqual(await request("PATCH", "/update/8", { completed: true }), {
      status: 404, body: { message: "Todo not found." },
    });
    assert.deepEqual(await request("DELETE", "/delete/8"), {
      status: 404, body: { message: "Todo not found." },
    });
  });

  await t.test("returns a JSON 404 for unknown routes", async () => {
    assert.deepEqual(await request("GET", "/missing"), {
      status: 404, body: { message: "Route not found." },
    });
  });

  await t.test("hides internal errors from API responses", async (t) => {
    t.mock.method(console, "error", () => {});
    database.findMany.mock.mockImplementation(async () => {
      throw new Error("Internal database failure");
    });

    assert.deepEqual(await request("GET", "/todos"), {
      status: 500, body: { message: "Something went wrong." },
    });
  });
});
