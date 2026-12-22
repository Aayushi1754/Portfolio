import React,{useRef,useEffect} from 'react'


const ParticlesBackground = () => {
  const canvasRef=useRef(null);
  useEffect(() =>{
    const canvas =canvasRef.current;
    // canvas is empty and so we will draw 2d  animations in it
    const ctx=canvas.getContext("2d");
    let particles =[];
    const particleCount=50; // number of partcile to be displayed
    const colors=["rgba(255,255,255,0.7)"]; // colour of particle
    class Particle{
      constructor(){ // to set the properties of the object
        this.x=Math.random()*canvas.width; //partcile can original in any direction in x-axis
        this.y=Math.random()* canvas.height; // particle  can originate in any direction in y-axis
        this.radius=Math.random()*2+1; //size of partciel from 1 to 3 pixel
        this.color=colors[Math.floor(Math.random()*colors.length)] // access random colour form the color array
        this.speedX=(Math.random() -0.5)*0.5; //speed in x-axis
        this.speedY=(Math.random() -0.5)*0.5; // speed in Y-axis

      }
      draw(){ // drawing animation
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2); // circler shaped partcile
        ctx.shadowBlur=10; // shaodw
        ctx.shadowColor=this.color;
        ctx.fillStyle=this.color;
        ctx.fill(); // draw to canvas
      }
      update(){
        this.x+=this.speedX; // to move partcile in x direction
        this.y+=this.speedY;
        if(this.x<0) this.x=canvas.width; // partcile move outside the right border, insert it from the left
        if(this.x>canvas.width) this.x=0; // if particle moved out of left then insert it from the right part
        if(this.y<0) this.y=canvas.height; // if partcile moved out of top then insert from bottom
        if(this.y>canvas.height) this.y=0;
        // if partcile moved out of bottom then insert it from thr top
        this.draw();


      }

    }
    // to make particle look on the canvas
    function createParticle(){
      particles=[];
      for(let i=0;i<particleCount;i++)
      {
        particles.push(new Particle());
      }
    }

    function handleResize() // we want canvas size to be same as window size and should be resized whenever window is resized
    {
      canvas.width=window.innerWidth;
      canvas.height=window.innerHeight;
      createParticle();
    }
    handleResize();
    window.addEventListener("resize",handleResize)

    let animationId;
    function animate(){
      ctx.clearRect(0,0,canvas.width,canvas.height);// animation is done frame by frame and clear is used such that previous frame do not leave any trail
      particles.forEach((p) => p.update());
      animationId=requestAnimationFrame(animate);// schedule next frame

    }
    animate();
    // now whenever nay component is unmounted to website is topped we wont to stop the animation adn prevent it form running 24*7 otherwise memory leak will be there
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize)
    }
  },[])
  return (
    <canvas
    ref={canvasRef}
    className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
      {/* pointer-event none means it will not block any action and z-0 means it will be behind all the other elements */}

    </canvas>
  )
}

export default ParticlesBackground