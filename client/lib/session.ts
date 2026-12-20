let entered = false;

export const hasEnteredApp = () => entered;
export const markEnteredApp = () => {
  entered = true;
};
export const clearSession = () => {
  entered = false;
};
