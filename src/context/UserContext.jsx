import { generateAIResponse } from '../Gemini';
import { dataContext } from './context';
import { useRef, useState } from 'react';

const UserContext = ({ children }) => {
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const [speaking , setSpeaking] = useState(false);
  const [prompt , setPrompt] = useState("Listening...")
  const [responseAi , setResponseAi] = useState(false);
 
  
//! text convert into speak form :
  function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);
  
    text_speak.volume = 1;
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.lang = 'en-US';

     text_speak.onend = () => {
    setSpeaking(false); 
  };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(text_speak);
  }

//! apiresponse:
async function apiResponse(prompt){
  const result = await generateAIResponse(prompt);
 let newText = result.replace(/\*+/g, '');
  setPrompt(newText)
speak(newText);
setResponseAi(true)
setTimeout(()=>{
setSpeaking(false);
}, 5000)
return ;
} 

  // Initialize recognition only once
  if (!recognitionRef.current ) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      
    
      rec.lang = 'en-US';         
      rec.continuous = false;
      rec.interimResults = false;     // Partial results bhi dikhao
      
      rec.onstart = () => {
        console.log("🎤 Mic started - Listening...");
        setListening(true);
      };

rec.onresult = (e) => {
let finalText =e.results[0][0].transcript;
console.log(finalText);
setPrompt(finalText);
setTranscript(finalText);
takeCommand(finalText.toLowerCase())
};
      
rec.onerror = (e) => {
        console.log("Error:", e.error);
        setListening(false);
      };

      rec.onend = () => {
        console.log("Mic stopped");
        setListening(false);
      };

      rec.onspeechend = () => {
        console.log("Speech ended");
      };

      rec.onnomatch = () => {
        console.log("No match found");
      };

      recognitionRef.current = rec;
    } else {
      console.log(" SpeechRecognition not supported in this browser");
    }
  }

  const recognition = recognitionRef.current;

//! take command function:
function takeCommand(command) {
 const websites = {
  // Social Media
  'youtube': 'https://www.youtube.com',
  'instagram': 'https://www.instagram.com',
  'facebook': 'https://www.facebook.com',
  'twitter': 'https://www.twitter.com',
  'linkedin': 'https://www.linkedin.com',
  'snapchat': 'https://www.snapchat.com',
  'pinterest': 'https://www.pinterest.com',
  
  // Entertainment
  'netflix': 'https://www.netflix.com',
  'hotstar': 'https://www.hotstar.com',
  'prime video': 'https://www.primevideo.com',
  'spotify': 'https://www.spotify.com',
  
  // Shopping
  'amazon': 'https://www.amazon.in',
  'flipkart': 'https://www.flipkart.com',
  'myntra': 'https://www.myntra.com',
  
  // Productivity
  'gmail': 'https://mail.google.com',
  'drive': 'https://drive.google.com',
  'github': 'https://www.github.com',
  'chatgpt': 'https://chat.openai.com',
  
  // News
  'news': 'https://news.google.com',
};
  if (command.includes('open')) {
    for (let site in websites) {
      if (command.includes(site)) {
        window.open(websites[site], '_blank');
        speak(`Opening ${site}`);
        setPrompt(`Opening ${site}`);
        setResponseAi(true);
        return;  
      }
    }
  }
    
  // ==========  TIME & DATE ==========
    if (command.includes('time')) {
      let time = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit', minute: '2-digit', hour12: true
      });
      speak(`The time is ${time}`);
      setPrompt(`🕐 ${time}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('date') || command.includes('today')) {
      let date = new Date().toLocaleDateString('en-IN', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });
      speak(`Today is ${date}`);
      setPrompt(`📅 ${date}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('day')) {
      let day = new Date().toLocaleDateString('en-IN', { weekday: 'long' });
      speak(`Today is ${day}`);
      setPrompt(`📆 ${day}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('month')) {
      let month = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      speak(`Current month is ${month}`);
      setPrompt(`📆 ${month}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('year')) {
      let year = new Date().getFullYear();
      speak(`Current year is ${year}`);
      setPrompt(`📆 ${year}`);
      setResponseAi(true);
      return;
    }

     // ==========  FUN & ENTERTAINMENT ==========
      if (command.includes('joke')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? He was outstanding in his field!",
        "Why don't eggs tell jokes? They'd crack each other up!",
        "What do you call a fake noodle? An impasta!",
        "Why did the bicycle fall over? Because it was two tired!",
        "What do you call a bear with no teeth? A gummy bear!",
        "Why can't your nose be 12 inches long? Because then it would be a foot!",
      ];
      let joke = jokes[Math.floor(Math.random() * jokes.length)];
      speak(joke);
      setPrompt(`😂 ${joke}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('flip') || command.includes('coin') || command.includes('toss')) {
      let result = Math.random() < 0.5 ? 'Heads' : 'Tails';
      speak(`The coin shows ${result}`);
      setPrompt(`🪙 ${result}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('roll') || command.includes('dice')) {
      let result = Math.floor(Math.random() * 6) + 1;
      speak(`The dice shows ${result}`);
      setPrompt(`🎲 ${result}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('random number')) {
      let match = command.match(/between\s*(\d+)\s*and\s*(\d+)/);
      let min = match ? parseInt(match[1]) : 1;
      let max = match ? parseInt(match[2]) : 100;
      let result = Math.floor(Math.random() * (max - min + 1)) + min;
      speak(`Random number is ${result}`);
      setPrompt(`🔢 Random: ${result}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('should i') || command.includes('will i')) {
      const answers = [
        "Yes, definitely!", "No, I don't think so", "Maybe, try again later",
        "Absolutely yes!", "I wouldn't count on it", "Signs point to yes",
        "Ask again later", "Go for it!", "Better not to",
      ];
      let answer = answers[Math.floor(Math.random() * answers.length)];
      speak(answer);
      setPrompt(`🎱 ${answer}`);
      setResponseAi(true);
      return;
    }

      // ==========  CHAT & GREETINGS ==========
    if (command.includes('hello') || command.includes('hi') || command.includes('hey')) {
      const greetings = [
        "Hello! How can I help you today?",
        "Hi there! What can I do for you?",
        "Hey! I'm Shifra, ready to assist!",
      ];
      let greeting = greetings[Math.floor(Math.random() * greetings.length)];
      speak(greeting);
      setPrompt(`👋 ${greeting}`);
      setResponseAi(true);
      return;
    }

    if (command.includes('how are you')) {
      speak("I'm doing great! Thanks for asking. How can I help you?");
      setPrompt("😊 I'm doing great!");
      setResponseAi(true);
      return;
    }

    if (command.includes('your name') || command.includes('who are you')) {
      speak("I'm Shifra, your personal AI assistant created to help you!");
      setPrompt("🤖 I'm Shifra!");
      setResponseAi(true);
      return;
    }

    if (command.includes('thank')) {
      speak("You're welcome! Happy to help!");
      setPrompt("😊 You're welcome!");
      setResponseAi(true);
      return;
    }

    if (command.includes('bye') || command.includes('goodbye') || command.includes('good night')) {
      speak("Goodbye! Have a wonderful day!");
      setPrompt("👋 Goodbye!");
      setResponseAi(true);
      return;
    }

    if (command.includes('good morning')) {
      speak("Good morning! Hope you have a fantastic day ahead!");
      setPrompt("🌅 Good Morning!");
      setResponseAi(true);
      return;
    }

    if (command.includes('good evening')) {
      speak("Good evening! How can I assist you tonight?");
      setPrompt("🌆 Good Evening!");
      setResponseAi(true);
      return;
    }

    
    // ==========  WEATHER (OpenWeatherMap API) ==========
    if (command.includes('weather')) {
      let city = command.replace('weather', '').replace('in', '').replace('of', '').trim() || 'Lucknow';
      
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
      
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        .then(res => res.json())
        .then(data => {
          if (data.main) {
            let temp = Math.round(data.main.temp);
            let desc = data.weather[0].description;
            let humidity = data.main.humidity;
            speak(`Weather in ${city} is ${temp} degrees celsius with ${desc}. Humidity is ${humidity} percent.`);
            setPrompt(`🌤️ ${city}: ${temp}°C, ${desc}`);
          } else {
            speak(`Sorry, couldn't find weather for ${city}`);
            setPrompt(`❌ Weather not found`);
          }
          setResponseAi(true);
        })
        .catch(() => {
          speak("Sorry, couldn't fetch weather. Please check your internet connection.");
          setPrompt("❌ Weather error");
          setResponseAi(true);
        });
      return;
    }



  apiResponse(command);
}



  let value = {
    recognition,
    listening,
    transcript,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    responseAi,
    setResponseAi,
    setPrompt
  };

  return (
    <dataContext.Provider value={value}>
      {children}
    </dataContext.Provider>
  );
};

export default UserContext;