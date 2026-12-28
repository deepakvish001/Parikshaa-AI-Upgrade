import StairLight from "./stair-light";

export default function Stairs() {
  return (
    <div className="stairs">
      <StairLight id="ground" floor="Ground floor" />
      <StairLight id="first" floor="First floor" />
    </div>
  );
}
