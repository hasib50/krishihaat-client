// Uploads a file to ImgBB and returns its URL
export async function uploadImage(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("ImgBB key is missing in .env.local");
  const body = new FormData();
  body.append("image", file);
  const json = await (await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body })).json();
  if (!json.success) throw new Error("Photo upload failed");
  return json.data.url;
}
