const origin = "https://app.insakma.rs";

export function submitToMautic(data: FormData, returnPath: string, formId: 1 | 2 = 1): Promise<void> {
  const formName = formId === 1 ? "formazaupit" : "formazakviz";
  data.delete("_honey");
  data.set("mauticform[formId]", String(formId));
  data.set("mauticform[formName]", formName);
  data.set("mauticform[messenger]", "1");
  data.set("mauticform[return]", new URL(returnPath, location.origin).href);
  data.set("mauticform[submit]", "1");

  const frame = document.createElement("iframe");
  frame.name = "inquiry-" + crypto.randomUUID();
  frame.hidden = true;
  const request = document.createElement("form");
  request.method = "POST";
  request.action = origin + "/form/submit?formId=" + formId;
  request.target = frame.name;
  request.enctype = "multipart/form-data";
  request.hidden = true;
  data.forEach((value, key) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = String(value);
    request.append(input);
  });

  // Mautic messenger returns JSON via postMessage even for validation errors.
  return new Promise<void>((resolve, reject) => {
    function cleanup() {
      window.clearTimeout(timeout);
      window.removeEventListener("message", receive);
      request.remove();
      frame.remove();
    }

    function receive(event: MessageEvent) {
      if (event.origin !== origin || event.source !== frame.contentWindow) return;
      let response;
      try {
        response = JSON.parse(event.data);
      } catch {
        return;
      }
      if (response?.formName !== formName) return;
      cleanup();
      if (response.success === 1 || response.success === true) resolve();
      else reject(new Error("Mautic rejected inquiry"));
    }

    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Mautic did not respond"));
    }, 30000);
    window.addEventListener("message", receive);
    try {
      document.body.append(frame, request);
      request.submit();
    } catch (error) {
      cleanup();
      reject(error);
    }
  });
}
