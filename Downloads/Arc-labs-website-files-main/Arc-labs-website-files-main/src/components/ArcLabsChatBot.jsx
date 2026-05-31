import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpIcon,
  Bot,
  GraduationCap,
  Layers,
  MessageCircle,
  Paperclip,
  Rocket,
  School,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { PRODUCTS } from "../data/products";

const quickPrompts = [
  { label: "School lab setup", icon: School, prompt: "Do you set up AI and Robotics labs for schools?" },
  { label: "College training", icon: GraduationCap, prompt: "What programs do you offer for colleges?" },
  { label: "IoT kits", icon: Layers, prompt: "Which IoT kit is best for beginners?" },
  { label: "CSR labs", icon: Rocket, prompt: "Can ARC LABS support CSR funded STEM labs?" },
];

const contactText =
  "You can contact ARC LABS at +91 78158 09412, +91 40 3565 9806, hello@arclabs.in, or sales@arclabs.in. WhatsApp is also available from the floating button.";

function useAutoResizeTextarea({ minHeight, maxHeight }) {
  const textareaRef = useRef(null);

  const adjustHeight = useCallback(
    (reset) => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }
      textarea.style.height = `${minHeight}px`;
      const nextHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight || Infinity)
      );
      textarea.style.height = `${nextHeight}px`;
    },
    [minHeight, maxHeight]
  );

  useEffect(() => {
    if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
  }, [minHeight]);

  return { textareaRef, adjustHeight };
}

function productSummary() {
  return PRODUCTS.map(
    (product) =>
      `${product.name}: ${product.tagline} Approx. price Rs.${product.price.toLocaleString("en-IN")}. Best for ${product.for.join(", ")}.`
  ).join("\n");
}

function getBotAnswer(rawQuestion) {
  const question = rawQuestion.toLowerCase();

  if (!question.trim()) {
    return "Tell me what you are looking for: school lab setup, college training, IoT kits, CSR labs, certification, pricing, or contact details.";
  }

  if (/(hi|hello|hey|good morning|good evening|namaste)/.test(question)) {
    return "Hello, welcome to ARC LABS. I can help you with AI, IoT, Robotics lab setup, training programs, IoT kits, CSR partnerships, certification, pricing, and contact details.";
  }

  if (/(what.*arc|who.*arc|about|company|arc labs)/.test(question)) {
    return "ARC LABS is a Hyderabad-based STEM lab implementation company. We build AI, IoT, Robotics, and Industrial IoT labs for schools, colleges, and CSR partners across India. We provide hardware kits, curriculum, teacher training, installation, certification, and annual support.";
  }

  if (/(school|class|student|stem lab|lab setup|robotics lab|ai lab)/.test(question)) {
    return "Yes. ARC LABS sets up AI, IoT, Robotics, and STEM labs for schools. A typical school package includes hardware kits, NEP-aligned curriculum, installation, lab branding, teacher training, student activities, and support.";
  }

  if (/(college|engineering|workshop|internship|training|faculty)/.test(question)) {
    return "For colleges, ARC LABS offers hands-on training in IoT, Embedded Systems, Robotics, Industrial IoT, AIoT, Cloud IoT, and project-based workshops. Programs can run as 2-day workshops, 3-day intensives, or 5-day bootcamps with certification.";
  }

  if (/(product|kit|iot kit|board|price|cost|buy|basic|lite|pro|experience)/.test(question)) {
    if (/basic/.test(question)) {
      const p = PRODUCTS.find((item) => item.id === "basic");
      return `${p.name} is the affordable starter kit for basic IoT and embedded learning. Approx. price: Rs.${p.price.toLocaleString("en-IN")}. It includes Arduino UNO, ESP32, essential sensors, display outputs, relays, sample code, manual, and support.`;
    }
    if (/lite|beginner/.test(question)) {
      const p = PRODUCTS.find((item) => item.id === "lite");
      return `${p.name} is best for beginners and school/early college labs. Approx. price: Rs.${p.price.toLocaleString("en-IN")}. It supports Arduino and ESP32 with common sensors, OLED, relays, buzzer, and learning examples.`;
    }
    if (/experience|flagship|best/.test(question)) {
      const p = PRODUCTS.find((item) => item.id === "experience");
      return `${p.name} is the flagship all-in-one trainer. Approx. price: Rs.${p.price.toLocaleString("en-IN")}. It supports Arduino, ESP32, STM32, Raspberry Pi Pico, Raspberry Pi 4/5, LoRa, GSM/4G, RS485, sensors, cloud IoT, and AIoT projects.`;
    }
    if (/pro|advanced|raspberry|edge/.test(question)) {
      const p = PRODUCTS.find((item) => item.id === "pro");
      return `${p.name} is for advanced IoT, Raspberry Pi, ESP32, edge AI, research, and industrial training. Approx. price: Rs.${p.price.toLocaleString("en-IN")}.`;
    }
    return `ARC LABS offers these IoT kits:\n${productSummary()}`;
  }

  if (/(csr|corporate|fund|beneficiary|impact|schedule vii|donation)/.test(question)) {
    return "Yes. ARC LABS supports CSR-funded STEM labs. We help with lab implementation, cost-per-beneficiary planning, Schedule VII education alignment, impact reports, before/after documentation, and long-term outcome tracking.";
  }

  if (/(industrial|iiot|automation|factory|modbus|mqtt|opc|scada|plc)/.test(question)) {
    return "ARC LABS provides Industrial IoT and smart automation solutions including sensor dashboards, MQTT/Modbus/OPC-UA workflows, factory monitoring, predictive maintenance concepts, cloud dashboards, and training-oriented IIoT deployments.";
  }

  if (/(certificate|certification|verify|registry|course completion)/.test(question)) {
    return "ARC LABS has a certificate verification system. You can verify certificates at /verify using the Certificate ID. Demo IDs include ARC4F2K, ARC7K9P, and ARCM3XQ.";
  }

  if (/(duration|days|bootcamp|intensive)/.test(question)) {
    return "Training durations include 2-day workshops, 3-day intensive programs, and 5-day bootcamps. The right duration depends on the topic, student level, and whether the program includes projects or certification.";
  }

  if (/(location|address|hyderabad|where|based)/.test(question)) {
    return "ARC LABS is based in Hyderabad, Telangana, India. Address listed on the site: PLOTNO : 1EP, BRINDAVAN MEADOWS, SAHEBNAGAR KALAN, Hyderabad - 500007.";
  }

  if (/(phone|email|contact|call|whatsapp|sales|quote|demo)/.test(question)) {
    return contactText;
  }

  if (/(teacher|trainer|faculty|support|installation|curriculum)/.test(question)) {
    return "ARC LABS provides complete implementation support: curriculum, hardware kits, installation, teacher/faculty training, certification, manuals, sample code, and post-installation technical support.";
  }

  return "I can help with ARC LABS services, school lab setup, college workshops, IoT kits, CSR-funded labs, Industrial IoT, certification, pricing, location, and contact details. For exact quotes or custom requirements, " + contactText;
}

function ChatMessage({ message }) {
  return (
    <div className={`arc-chat-message arc-chat-message--${message.role}`}>
      <div className="arc-chat-avatar">
        {message.role === "bot" ? <Bot size={15} /> : "You"}
      </div>
      <div className="arc-chat-bubble">{message.text}</div>
    </div>
  );
}

export default function ArcLabsChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello, welcome to ARC LABS. I am your website assistant. Ask me about AI, IoT, Robotics labs, products, pricing, CSR, training, certification, or contact details.",
    },
  ]);
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 46,
    maxHeight: 130,
  });
  const chatBodyRef = useRef(null);

  const suggestions = useMemo(() => quickPrompts, []);

  useEffect(() => {
    if (isOpen && chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [isOpen, messages]);

  const sendMessage = useCallback(
    (input) => {
      const userText = (input || message).trim();
      if (!userText) return;
      const answer = getBotAnswer(userText);
      setMessages((prev) => [
        ...prev,
        { role: "user", text: userText },
        { role: "bot", text: answer },
      ]);
      setMessage("");
      adjustHeight(true);
      setIsOpen(true);
    },
    [adjustHeight, message]
  );

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="arc-chatbot" aria-live="polite">
      {isOpen && (
        <div className="arc-chat-panel">
          <div className="arc-chat-header">
            <div>
              <div className="arc-chat-kicker">ARC LABS AI Assistant</div>
              <h2>How can I help you?</h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="arc-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </Button>
          </div>

          <div className="arc-chat-body" ref={chatBodyRef}>
            {messages.map((item, index) => (
              <ChatMessage key={`${item.role}-${index}`} message={item} />
            ))}
          </div>

          <div className="arc-chat-prompts">
            {suggestions.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} type="button" onClick={() => sendMessage(item.prompt)}>
                  <Icon size={14} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="arc-chat-input-wrap">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask about lab setup, kits, pricing, CSR..."
              className="arc-chat-input"
              style={{ overflow: "hidden" }}
            />
            <div className="arc-chat-actions">
              <Button variant="ghost" size="icon" className="arc-chat-attach" aria-label="Attachment placeholder">
                <Paperclip size={16} />
              </Button>
              <Button
                className="arc-chat-send"
                size="icon"
                onClick={() => sendMessage()}
                disabled={!message.trim()}
                aria-label="Send message"
              >
                <ArrowUpIcon size={17} />
              </Button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="arc-chat-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close ARC LABS chat" : "Open ARC LABS chat"}
      >
        <MessageCircle size={23} />
        {!isOpen && <span>Ask ARC AI</span>}
      </button>
    </div>
  );
}
