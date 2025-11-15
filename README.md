## Submitting Forms as JSON

This pattern converts form data into a JSON payload for endpoints that require it. The process is similar to a standard `FormData` submission but adds a manual conversion step.

First, a `FormData` object captures the form's values. A new, empty JavaScript object is then created. The `FormData` is iterated, and each key/value pair is copied into the new object.

Finally, this plain object is sent as the body of a `fetch` request. The `Content-Type` header must be explicitly set to `application/json`.

**Note:** This approach has a significant limitation. It does not correctly handle forms with multiple values bound to the same key, such as a group of checkboxes.