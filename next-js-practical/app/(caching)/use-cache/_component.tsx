import { InvalidateTimer } from "./_action";

export default function InValidateButton() {
  return (
    <form action={InvalidateTimer}>
      <button type="submit" className="btn-primary">
        Click to invalidate
      </button>
    </form>
  );
}
