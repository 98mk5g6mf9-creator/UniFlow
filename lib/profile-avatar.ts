const MAX_AVATAR_FILE_SIZE = 2 * 1024 * 1024;

export function validateAvatarFile(file: File) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Seleziona un'immagine valida.");
  }

  if (file.size > MAX_AVATAR_FILE_SIZE) {
    throw new Error("L'immagine deve essere inferiore a 2 MB.");
  }
}

export function readAvatarFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Impossibile leggere l'immagine selezionata."));
    };

    reader.onerror = () => {
      reject(new Error("Impossibile leggere l'immagine selezionata."));
    };

    reader.readAsDataURL(file);
  });
}
