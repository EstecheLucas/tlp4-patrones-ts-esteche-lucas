import { runObserver } from "./observer/index.js";
import { runAdapter } from "./adapter/index.js";
import { runSingleton } from "./singleton/index.js";
import { runFactory } from "./factory/index.js";

(async () => {
  console.log("OBSERVER");
  runObserver();  
  console.log("ADAPTER");
  await runAdapter(); 
  console.log("SINGLETON"); 
  runSingleton();
  console.log("FACTORY");
  runFactory();
})();
