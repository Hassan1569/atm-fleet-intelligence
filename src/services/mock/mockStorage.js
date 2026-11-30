const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockRequest = async (data, ms = 400) => {
  await delay(ms);
  return JSON.parse(JSON.stringify(data)); // Return a deep copy to prevent mutation
};