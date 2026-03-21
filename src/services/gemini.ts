const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function countCharmsInImage(file: File) {
  const base64 = await toBase64(file);

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Count the number of charms in this image. Only return a number.",
              },
              {
                inline_data: {
                  mime_type: file.type,
                  data: base64.split(",")[1],
                },
              },
            ],
          },
        ],
      }),
    }
  );

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  return parseInt(text) || 0;
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}
