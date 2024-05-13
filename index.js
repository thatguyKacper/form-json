form.addEventListener('submit', (event) => {
  event.preventDefault()

  const data = new FormData(event.target)
  const body = {}

  for (const [key, value] of data.entries()) {
    body[key] = value
  }

  fetch('/api/form', {
    method: 'POST',

    body: JSON.stringify(body),
    headers: {
      'content-type': 'application/json',
    },
  })
    .then((response) => response.json())
    .then((body) => console.log('Got response:', body))
})
