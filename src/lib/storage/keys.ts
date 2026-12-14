/** Raw uploads land here, private, and a lifecycle rule deletes them after a day. The user id lets
 *  finaliseUpload check that the file belongs to whoever asks for it. */
export const incomingKey = (userId: string) => `incoming/${userId}/${crypto.randomUUID()}`;
export const isIncomingKeyFor = (key: string, userId: string) =>
  new RegExp(`^incoming/${userId.replace(/[^\w-]/g, "")}/[0-9a-f-]{36}$`).test(key);

/** Processed photos: content-hash names, so they can be cached forever. */
export const profilePhotoKey = (profileId: string, hash: string) => `profiles/${profileId}/${hash}.webp`;
