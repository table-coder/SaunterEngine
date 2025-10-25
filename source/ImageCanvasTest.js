const testimg = new Image();
testimg.src = vm._ap + "assets/images/test.png";

testimg.onload = () => {
  const canvas = vm.runtime.renderer.canvas;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
};