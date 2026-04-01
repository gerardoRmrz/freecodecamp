const minutesTomSeconds = 60000;
const sessionTime = 25 * minutesTomSeconds; //mSECONDS
const breakTime = 5 * minutesTomSeconds;

const initialState = {
  remainingTime: sessionTime,
  sessionLength: sessionTime,
  breakLength: breakTime,
  isRunning: false,
  isSession: true,
  resetAudio: false,
};

export default initialState;
