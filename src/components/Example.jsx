import { decrement, increment } from "../redux/counterSlice";
import { useDispatch, useSelector } from "react-redux";

function Example() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

  return (
    <div>
      <p className="mb-3">Conteggio: {count}</p>
      <button
        className="mr-3"
        aria-label="increment value"
        onClick={() => dispatch(increment())} >
          Incrementa +
           </button>
           <button
        className="mr-3"
        aria-label="increment value"
        onClick={() => dispatch(decrement())} >
          Decrementa -
           </button>
    </div>
  );
}

export default Example;