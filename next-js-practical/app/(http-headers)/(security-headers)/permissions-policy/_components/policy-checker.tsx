"use client";

import { useState } from "react";

type Policy = {
  allowsFeature: (feature: string) => boolean;
};

type PolicyDocument = Document & {
  permissionsPolicy?: Policy;
  featurePolicy?: Policy;
};

export default function PolicyChecker() {
  const [result, setResult] = useState("No check yet.");

  function checkPolicy() {
    const policyDocument = document as PolicyDocument;
    // Some browsers expose policy inspection under the older API name.
    const policy =
      policyDocument.permissionsPolicy ?? policyDocument.featurePolicy;

    if (!policy) {
      setResult("Policy inspection is unavailable. Try Chrome or Edge.");
      return;
    }

    const camera = policy.allowsFeature("camera") ? "Allowed" : "Blocked";
    const microphone = policy.allowsFeature("microphone") ? "Allowed" : "Blocked";

    setResult(`Camera: ${camera} by policy\nMicrophone: ${microphone} by policy`);
  }

  return (
    <main className="space-y-3 p-4">
      <h1 className="text-lg font-bold">Camera and microphone policy</h1>
      <button
        type="button"
        onClick={checkPolicy}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Check policy
      </button>
      <p role="status" className="whitespace-pre-line">
        {result}
      </p>
    </main>
  );
}
