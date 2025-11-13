import PageLayout from "./layouts/page-layout";
import { useStore } from "./store/use-store";
import "./index.css";
import Button from "./components/button";

const App = () => {
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const decrement = useStore((state) => state.decrement);
  const reset = useStore((state) => state.reset);

  const handleIncrement = () => {
    increment();
  };

  const handleDecrement = () => {
    decrement();
  };

  const handleReset = () => {
    reset();
  };

  return (
    <PageLayout>
      <main className="mx-auto pt-12">
        <div className="text-center">
          <p className="simple-text mb-4 text-2">Count: {count}</p>
          <div className="flex justify-center gap-4">
            <Button onClick={handleDecrement} type="button">
              -
            </Button>
            <Button onClick={handleReset} type="button">
              Сбросить
            </Button>
            <Button onClick={handleIncrement} type="button">
              +
            </Button>
          </div>
        </div>
      </main>
    </PageLayout>
  );
};

export default App;
