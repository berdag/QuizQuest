const questions = [
  {
    question: "Which package contains the AWT classes?",
    answers: [
      { text: "java.awt", correct: true },
      { text: "java.swing", correct: false },
      { text: "java.applet", correct: false },
      { text: "java.gui", correct: false },
    ]
  },
  {
    question: "Which class is the top-level container in AWT?",
    answers: [
      { text: "Panel", correct: false },
      { text: "Frame", correct: true },
      { text: "Window", correct: false },
      { text: "Dialog", correct: false },
    ]
  },
  {
    question: "Which method is used to set the layout of a container?",
    answers: [
      { text: "setLayout()", correct: true },
      { text: "addLayout()", correct: false },
      { text: "layout()", correct: false },
      { text: "setManager()", correct: false },
    ]
  },
  {
    question: "What is the default layout manager for Frame in AWT?",
    answers: [
      { text: "FlowLayout", correct: false },
      { text: "GridLayout", correct: false },
      { text: "BorderLayout", correct: true },
      { text: "CardLayout", correct: false },
    ]
  },
  {
    question: "Which of the following is not an AWT component?",
    answers: [
      { text: "Button", correct: false },
      { text: "Label", correct: false },
      { text: "TextField", correct: false },
      { text: "JButton", correct: true },
    ]
  },
  {
    question: "Swing components are based on which class hierarchy?",
    answers: [
      { text: "java.awt.*", correct: false },
      { text: "javax.swing.*", correct: true },
      { text: "java.event.*", correct: false },
      { text: "java.ui.*", correct: false },
    ]
  },
  {
    question: "Which of the following is a lightweight component?",
    answers: [
      { text: "Frame", correct: false },
      { text: "Dialog", correct: false },
      { text: "JButton", correct: true },
      { text: "Canvas", correct: false },
    ]
  },
  {
    question: "What is the purpose of the EventListener interface?",
    answers: [
      { text: "To manage layouts", correct: false },
      { text: "To handle GUI events", correct: true },
      { text: "To create components", correct: false },
      { text: "To control threads", correct: false },
    ]
  },
  {
    question: "Which method is used to make a Frame visible?",
    answers: [
      { text: "show()", correct: false },
      { text: "display()", correct: false },
      { text: "setVisible(true)", correct: true },
      { text: "visible(true)", correct: false },
    ]
  },
  {
    question: "Which Swing class is used to create a text box?",
    answers: [
      { text: "JLabel", correct: false },
      { text: "JTextField", correct: true },
      { text: "JTextArea", correct: false },
      { text: "JPanel", correct: false },
    ]
  },
  {
    question: "In Swing, which class is used to display a message dialog?",
    answers: [
      { text: "JOptionPane", correct: true },
      { text: "JDialog", correct: false },
      { text: "JWindow", correct: false },
      { text: "JLabel", correct: false },
    ]
  },
  {
    question: "What is the function of repaint() method?",
    answers: [
      { text: "Destroys the component", correct: false },
      { text: "Refreshes the display area", correct: true },
      { text: "Sets background color", correct: false },
      { text: "Changes layout", correct: false },
    ]
  },
  {
    question: "Which layout arranges components in a single row or column?",
    answers: [
      { text: "BorderLayout", correct: false },
      { text: "GridLayout", correct: false },
      { text: "FlowLayout", correct: false },
      { text: "BoxLayout", correct: true },
    ]
  },
  {
    question: "Which method is used to handle button click events?",
    answers: [
      { text: "keyPressed()", correct: false },
      { text: "mouseClicked()", correct: false },
      { text: "actionPerformed()", correct: true },
      { text: "itemStateChanged()", correct: false },
    ]
  },
  {
    question: "The root class of all AWT components is:",
    answers: [
      { text: "Object", correct: false },
      { text: "Component", correct: true },
      { text: "Container", correct: false },
      { text: "Window", correct: false },
    ]
  },
  {
    question: "Which of the following provides a menu bar in Swing?",
    answers: [
      { text: "JMenu", correct: false },
      { text: "JMenuBar", correct: true },
      { text: "JToolBar", correct: false },
      { text: "JMenuItem", correct: false },
    ]
  },
  {
    question: "To group radio buttons in Swing, we use:",
    answers: [
      { text: "ButtonGroup", correct: true },
      { text: "JPanel", correct: false },
      { text: "JFrame", correct: false },
      { text: "JCheckBox", correct: false },
    ]
  },
  {
    question: "Which component allows the user to select from a drop-down list?",
    answers: [
      { text: "JList", correct: false },
      { text: "JComboBox", correct: true },
      { text: "JMenu", correct: false },
      { text: "JScrollPane", correct: false },
    ]
  },
  {
    question: "Which event is triggered when a window is closed?",
    answers: [
      { text: "windowOpened()", correct: false },
      { text: "windowClosing()", correct: true },
      { text: "windowClosed()", correct: false },
      { text: "windowDeactivated()", correct: false },
    ]
  },
  {
    question: "Which Swing container is used as the main window?",
    answers: [
      { text: "JPanel", correct: false },
      { text: "JFrame", correct: true },
      { text: "JDialog", correct: false },
      { text: "JApplet", correct: false },
    ]
  },

  // New Applet, Streams, Thread, Socket, RMI questions
  {
    question: "Which class does every Java applet extend?",
    answers: [
      { text: "Applet", correct: true },
      { text: "Frame", correct: false },
      { text: "Window", correct: false },
      { text: "Thread", correct: false },
    ]
  },
  {
    question: "Which method is called only once in an applet’s life cycle?",
    answers: [
      { text: "start()", correct: false },
      { text: "stop()", correct: false },
      { text: "init()", correct: true },
      { text: "destroy()", correct: false },
    ]
  },
  {
    question: "What is the difference between an applet and an application?",
    answers: [
      { text: "Applets run on browsers, applications run on JVM directly", correct: true },
      { text: "Applets use main() method, applications don’t", correct: false },
      { text: "Applets can’t be embedded in HTML pages", correct: false },
      { text: "Applications run slower than applets", correct: false },
    ]
  },
  {
    question: "Which tag is used to embed an applet in an HTML file?",
    answers: [
      { text: "<embed>", correct: false },
      { text: "<object>", correct: false },
      { text: "<applet>", correct: true },
      { text: "<java>", correct: false },
    ]
  },
  {
    question: "AWT stands for:",
    answers: [
      { text: "Abstract Window Toolkit", correct: true },
      { text: "Advanced Widget Tools", correct: false },
      { text: "Abstract Widget Toolkit", correct: false },
      { text: "Application Window Toolkit", correct: false },
    ]
  },
  {
    question: "Swing is a part of which package?",
    answers: [
      { text: "java.awt", correct: false },
      { text: "javax.swing", correct: true },
      { text: "java.swing", correct: false },
      { text: "javax.awt", correct: false },
    ]
  },
  {
    question: "Which Swing component is used to display a text label?",
    answers: [
      { text: "JTextField", correct: false },
      { text: "JLabel", correct: true },
      { text: "JButton", correct: false },
      { text: "JTextArea", correct: false },
    ]
  },
  {
    question: "Which AWT component allows a user to select from a dropdown list?",
    answers: [
      { text: "List", correct: false },
      { text: "Choice", correct: true },
      { text: "TextField", correct: false },
      { text: "Checkbox", correct: false },
    ]
  },
  {
    question: "Which method is used to add components to a Frame in AWT?",
    answers: [
      { text: "insert()", correct: false },
      { text: "add()", correct: true },
      { text: "put()", correct: false },
      { text: "attach()", correct: false },
    ]
  },
  {
    question: "Swing is built on top of:",
    answers: [
      { text: "AWT", correct: true },
      { text: "JavaFX", correct: false },
      { text: "SWT", correct: false },
      { text: "Java Beans", correct: false },
    ]
  },
  {
    question: "What is the function of Event Handling in AWT/Swing?",
    answers: [
      { text: "To manage mouse and keyboard input", correct: true },
      { text: "To draw shapes", correct: false },
      { text: "To handle file I/O", correct: false },
      { text: "To run multiple threads", correct: false },
    ]
  },
  {
    question: "A listener in Java is:",
    answers: [
      { text: "A class that waits for an event to occur", correct: true },
      { text: "A thread that runs continuously", correct: false },
      { text: "A graphics component", correct: false },
      { text: "None of the above", correct: false },
    ]
  },
  {
    question: "Which interface handles button click events?",
    answers: [
      { text: "ActionListener", correct: true },
      { text: "MouseListener", correct: false },
      { text: "KeyListener", correct: false },
      { text: "ItemListener", correct: false },
    ]
  },
  {
    question: "JFrame belongs to which library?",
    answers: [
      { text: "java.awt", correct: false },
      { text: "javax.swing", correct: true },
      { text: "java.io", correct: false },
      { text: "java.util", correct: false },
    ]
  },
  {
    question: "Streams in Java are used for:",
    answers: [
      { text: "Database operations", correct: false },
      { text: "File and data I/O", correct: true },
      { text: "GUI creation", correct: false },
      { text: "Thread synchronization", correct: false },
    ]
  },
  {
    question: "Which class is used to read bytes from a file?",
    answers: [
      { text: "FileReader", correct: false },
      { text: "FileInputStream", correct: true },
      { text: "BufferedReader", correct: false },
      { text: "InputStreamReader", correct: false },
    ]
  },
  {
    question: "Which class is used to read characters from a file?",
    answers: [
      { text: "FileReader", correct: true },
      { text: "FileInputStream", correct: false },
      { text: "Scanner", correct: false },
      { text: "DataInputStream", correct: false },
    ]
  },
  {
    question: "Object streams are used for:",
    answers: [
      { text: "Primitive data only", correct: false },
      { text: "Serializing objects", correct: true },
      { text: "Reading only text", correct: false },
      { text: "None of the above", correct: false },
    ]
  },
  {
    question: "The top-level class for all stream classes is:",
    answers: [
      { text: "InputStream", correct: false },
      { text: "OutputStream", correct: false },
      { text: "Reader/Writer", correct: false },
      { text: "All of the above", correct: true },
    ]
  },
  {
    question: "Which method closes a file stream?",
    answers: [
      { text: "stop()", correct: false },
      { text: "terminate()", correct: false },
      { text: "close()", correct: true },
      { text: "end()", correct: false },
    ]
  },
  {
    question: "Buffered streams are used to:",
    answers: [
      { text: "Reduce memory use", correct: false },
      { text: "Increase I/O efficiency", correct: true },
      { text: "Handle exceptions", correct: false },
      { text: "Encrypt data", correct: false },
    ]
  },
  {
    question: "Which class writes formatted text into a file?",
    answers: [
      { text: "PrintWriter", correct: true },
      { text: "FileWriter", correct: false },
      { text: "DataOutputStream", correct: false },
      { text: "OutputStream", correct: false },
    ]
  },
  {
    question: "What is a thread in Java?",
    answers: [
      { text: "A lightweight sub-process", correct: true },
      { text: "A GUI element", correct: false },
      { text: "A data structure", correct: false },
      { text: "A socket", correct: false },
    ]
  },
  {
    question: "Which method starts a thread execution?",
    answers: [
      { text: "run()", correct: false },
      { text: "begin()", correct: false },
      { text: "start()", correct: true },
      { text: "execute()", correct: false },
    ]
  },
  {
    question: "Thread.sleep() method is used to:",
    answers: [
      { text: "Stop the thread permanently", correct: false },
      { text: "Pause the thread temporarily", correct: true },
      { text: "Start a new thread", correct: false },
      { text: "Kill the thread", correct: false },
    ]
  },
  {
    question: "Which interface must be implemented to create a thread?",
    answers: [
      { text: "Runnable", correct: true },
      { text: "Threadable", correct: false },
      { text: "Executable", correct: false },
      { text: "Process", correct: false },
    ]
  },
  {
    question: "Which keyword is used for thread synchronization?",
    answers: [
      { text: "lock", correct: false },
      { text: "static", correct: false },
      { text: "synchronized", correct: true },
      { text: "sync", correct: false },
    ]
  },
  {
    question: "The run() method belongs to:",
    answers: [
      { text: "Thread class", correct: false },
      { text: "Runnable interface", correct: false },
      { text: "Both A and B", correct: true },
      { text: "Object class", correct: false },
    ]
  },
  {
    question: "Which method checks if a thread is alive?",
    answers: [
      { text: "alive()", correct: false },
      { text: "isAlive()", correct: true },
      { text: "checkAlive()", correct: false },
      { text: "status()", correct: false },
    ]
  },
  {
    question: "Which method sets the priority of a thread?",
    answers: [
      { text: "setLevel()", correct: false },
      { text: "setPriority()", correct: true },
      { text: "assignPriority()", correct: false },
      { text: "priority()", correct: false },
    ]
  },
  {
    question: "Which package is used for networking in Java?",
    answers: [
      { text: "java.net", correct: true },
      { text: "java.io", correct: false },
      { text: "java.nio", correct: false },
      { text: "javax.net", correct: false },
    ]
  },
  {
    question: "A socket in Java represents:",
    answers: [
      { text: "A connection endpoint", correct: true },
      { text: "A thread", correct: false },
      { text: "A stream", correct: false },
      { text: "A file", correct: false },
    ]
  },
  {
    question: "Which class is used for TCP connections on the client side?",
    answers: [
      { text: "ServerSocket", correct: false },
      { text: "Socket", correct: true },
      { text: "DatagramSocket", correct: false },
      { text: "URLConnection", correct: false },
    ]
  },
  {
    question: "Which class is used for UDP connections?",
    answers: [
      { text: "Socket", correct: false },
      { text: "DatagramSocket", correct: true },
      { text: "ServerSocket", correct: false },
      { text: "SocketServer", correct: false },
    ]
  },
  {
    question: "In socket programming, what does a port number identify?",
    answers: [
      { text: "The host name", correct: false },
      { text: "A specific process or service", correct: true },
      { text: "IP address", correct: false },
      { text: "Connection type", correct: false },
    ]
  },
  {
    question: "What is RMI in Java?",
    answers: [
      { text: "Remote Method Invocation", correct: true },
      { text: "Remote Management Interface", correct: false },
      { text: "Runtime Machine Interface", correct: false },
      { text: "Remote Messaging Integration", correct: false },
    ]
  },
  {
    question: "Which class creates a remote object in RMI?",
    answers: [
      { text: "UnicastRemoteObject", correct: true },
      { text: "RemoteServer", correct: false },
      { text: "RemoteStub", correct: false },
      { text: "Registry", correct: false },
    ]
  },
  {
    question: "The RMI registry is used to:",
    answers: [
      { text: "Store remote object references", correct: true },
      { text: "Manage threads", correct: false },
      { text: "Transfer data packets", correct: false },
      { text: "Create sockets", correct: false },
    ]
  },
  {
    question: "Which interface must be implemented by a remote object?",
    answers: [
      { text: "Remote", correct: true },
      { text: "Serializable", correct: false },
      { text: "Runnable", correct: false },
      { text: "ActionListener", correct: false },
    ]
  },
  {
    question: "The default port number for RMI registry is:",
    answers: [
      { text: "80", correct: false },
      { text: "1099", correct: true },
      { text: "8080", correct: false },
      { text: "443", correct: false },
    ]
  }
];


// DOM elements
const questionEl = document.getElementById("question");
const answerBtnContainer = document.getElementById("ans-button");
const nextBtn = document.getElementById("next");
const pageCounter = document.getElementById("page-counter");

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// Shuffle an array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Start Quiz
function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  shuffledQuestions = [...questions];
  shuffleArray(shuffledQuestions);
  nextBtn.innerText = "Next";
  showQuestion();
}

// Show Question
function showQuestion() {
  resetState();
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  
  // Page counter
  pageCounter.innerText = `${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
  
  questionEl.innerText = currentQuestion.question;
  
  // Shuffle choices
  const choices = [...currentQuestion.answers];
  shuffleArray(choices);

  choices.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    if(answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerBtnContainer.appendChild(button);
  });
}

// Reset state
function resetState() {
  nextBtn.style.display = "none";
  while(answerBtnContainer.firstChild) {
    answerBtnContainer.removeChild(answerBtnContainer.firstChild);
  }
}

// Handle answer selection
function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === "true";
  
  if(correct) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerBtnContainer.children).forEach(button => {
    if(button.dataset.correct === "true") button.classList.add("correct");
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

// Show final score
function showScore() {
  resetState();
  questionEl.innerText = `You scored ${score} / ${shuffledQuestions.length}!`;
  pageCounter.innerText = "";
  nextBtn.innerText = "Try again";
  nextBtn.style.display = "block";
}

// Handle next button
function handleNextButton() {
  currentQuestionIndex++;
  if(currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// Event listeners
nextBtn.addEventListener("click", () => {
  if(currentQuestionIndex < shuffledQuestions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

// Start quiz on load
startQuiz();
