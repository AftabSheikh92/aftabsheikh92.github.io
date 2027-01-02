import { content, applyText } from "/data.js";
content()
  .then(applyText)
  .catch(() => {});
