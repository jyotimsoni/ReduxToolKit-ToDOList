import {store} from '../../app/store';
import { addTask, deleteTask } from './taskSlice.jsx';


console.log(store.getState());

console.log(store.dispatch(addTask("Buy Mango")));
console.log(store.getState());


console.log(store.dispatch(addTask("Buy Grapes")));
console.log(store.dispatch(deleteTask(1)));
console.log(store.getState());

console.log(store.dispatch(addTask("Buy Apple")));
console.log(store.getState());


