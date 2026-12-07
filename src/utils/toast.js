export const showToast = (message, type = "success") => {
  window.dispatchEvent(
    new CustomEvent("cineverse:toast", {
      detail: {
        id: `${Date.now()}-${Math.random()}`,
        message,
        type,
      },
    }),
  );
};
