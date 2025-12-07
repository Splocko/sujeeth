import Image from 'next/image';
import ScrollingText from '../components/ScrollingText';

export default function Home() {
  return (
    <div className="container">
      <ScrollingText speed="normal">
        WELCOME TO SUJEETH KORAM'S OFFICIAL WEBSITE! (NOT A SCAM!)
      </ScrollingText>

      <h1 className="text-5xl font-extrabold text-center my-10 p-5 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white border-8 border-double border-yellow-400 shadow-2xl transform rotate-3 scale-105">
        HELLO WORLD! I AM SUJEETH KORAM!
      </h1>

      <div className="image-container">
        <Image
          src="https://via.placeholder.com/300x200.png?text=Sujeeth+Koram"
          alt="A very professional photo of Sujeeth Koram"
          width={300}
          height={200}
          className="spinning-logo"
        />
      </div>

      <p className="text-lg text-green-800 bg-yellow-200 p-4 rounded-xl border-4 border-dashed border-red-500 shadow-lg transform -rotate-2">
        I wanna do sum to do with medical idk what tho. Maybe like, cure everything? Or invent a new type of bandage that glows in the dark? The possibilities are endless, just like my ambition (and my procrastination)!
      </p>

      <h2 className="section-title">My Amazing Skills (Totally Real)</h2>
      <div className="flex-row">
        <div className="card">
          <h3>Expert in Procrastination</h3>
          <p>I can put off anything until the last minute, and still somehow (miraculously) get it done. A true talent!</p>
        </div>
        <div className="card">
          <h3>Master of Bullshit</h3>
          <p>I can talk my way out of (or into) anything. My words are like a beautiful, confusing maze.</p>
        </div>
        <div className="card">
          <h3>Medical Enthusiast (Kinda)</h3>
          <p>I once watched a documentary about surgery. Does that count? I also know where the heart is (usually).</p>
        </div>
      </div>

      <h2 className="section-title">My Vision for the Future (Very Important)</h2>
      <p className="text-xl text-blue-900 bg-pink-300 p-6 rounded-br-3xl border-8 border-dotted border-green-600 shadow-xl transform rotate-5">
        My vision is to revolutionize the medical field with... uh... things! Big things! Small things! Things that go beep! And maybe some things that don't. It's all very cutting-edge and top-secret, so I can't tell you more. But trust me, it's going to be HUGE. Like, really, really huge.
      </p>

      <h2 className="section-title">Contact Me (If You Dare)</h2>
      <p className="text-2xl text-purple-700 bg-orange-100 p-8 rounded-tl-full border-6 border-solid border-blue-400 shadow-2xl blinking-text">
        Don't actually contact me. I'm very busy. But if you *really* want to, just send a carrier pigeon to "Somewhere Over the Rainbow, Cloud Nine, Universe 42". I check my mail there... sometimes.
      </p>

      <div className="flex-row">
        <button>Click Me For Nothing!</button>
        <button>Don't Click Me!</button>
        <button>Seriously, Don't!</button>
      </div>

      <footer className="footer">
        &copy; 2025 Sujeeth Koram. All rights reserved. (Except the parts I made up, those are public domain.)
      </footer>
    </div>
  );
}
