// I timer di index.html, tenuti in un worker: qui restano puntuali anche a scheda nascosta.
const timers = new Map();

onmessage = ({ data: { id, delay } }) => {
  if (delay === undefined) {
    clearInterval(timers.get(id));
    timers.delete(id);
  } else {
    timers.set(id, setInterval(() => postMessage(id), delay));
  }
};
