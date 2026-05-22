import type { CardProps } from "../types/task";

function Card({ title, state, time }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>

      <p>{state}</p>

      <p>{time}</p>
    </div>
  );
}

export default Card;
