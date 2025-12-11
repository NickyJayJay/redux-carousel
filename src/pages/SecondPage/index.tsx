import { Breadcrumbs } from "../../components";
import { useAppSelector } from "../../redux/store";
import { selectActiveCard } from "../../redux/selectors/card";
import "./index.css";

export default function SecondPage() {
  const activeCard = useAppSelector(selectActiveCard);

  // COMPONENT ----------------------------------------------------------------

  return (
    <div className="second-page">
      <Breadcrumbs />
      <h1 className="header">Page #2</h1>
      <h2>Active Card:</h2>
      <p>ID: {activeCard?.id}</p>
      <p>Name: {activeCard?.name}</p>
    </div>
  );
}
