
import { Lottie } from "lottie-react";
import treeAnimation from "../assets/animations/Christmas Snowman.json";

export default function LottieTest() {
  return (
    <div style={{ width: 200 }}>
      <Lottie
        animationData={treeAnimation}
        loop={true}
        autoplay={true}
      />
    </div>
  );
}
