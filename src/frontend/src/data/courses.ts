export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Subject =
  | "Programming"
  | "History"
  | "Math"
  | "Science"
  | "Languages";

export interface Lesson {
  id: string;
  title: string;
  estimatedMinutes: number;
  videoUrl?: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  estimatedTime: string;
  description: string;
  thumbnailColor: string;
  lessons: Lesson[];
}

export const SUBJECT_COLORS: Record<Subject, string> = {
  Math: "bg-blue-500",
  Science: "bg-green-500",
  History: "bg-amber-500",
  Languages: "bg-purple-500",
  Programming: "bg-indigo-500",
};

export const SUBJECT_TEXT_COLORS: Record<Subject, string> = {
  Math: "text-blue-600 dark:text-blue-400",
  Science: "text-green-600 dark:text-green-400",
  History: "text-amber-600 dark:text-amber-400",
  Languages: "text-purple-600 dark:text-purple-400",
  Programming: "text-indigo-600 dark:text-indigo-400",
};

export const SUBJECT_BG_COLORS: Record<Subject, string> = {
  Math: "bg-blue-50 dark:bg-blue-950/30",
  Science: "bg-green-50 dark:bg-green-950/30",
  History: "bg-amber-50 dark:bg-amber-950/30",
  Languages: "bg-purple-50 dark:bg-purple-950/30",
  Programming: "bg-indigo-50 dark:bg-indigo-950/30",
};

export const SUBJECT_BORDER_COLORS: Record<Subject, string> = {
  Math: "border-blue-200 dark:border-blue-800",
  Science: "border-green-200 dark:border-green-800",
  History: "border-amber-200 dark:border-amber-800",
  Languages: "border-purple-200 dark:border-purple-800",
  Programming: "border-indigo-200 dark:border-indigo-800",
};

export const SUBJECT_PROGRESS_COLORS: Record<Subject, string> = {
  Math: "bg-blue-500",
  Science: "bg-green-500",
  History: "bg-amber-500",
  Languages: "bg-purple-500",
  Programming: "bg-indigo-500",
};

export const courses: Course[] = [
  {
    id: "python-intro",
    title: "Introduction to Python",
    subject: "Programming",
    difficulty: "Beginner",
    estimatedTime: "3 hours",
    description:
      "Master the fundamentals of Python programming — one of the most versatile and beginner-friendly languages. You'll learn to write clean code, handle data, and build real programs from scratch.",
    thumbnailColor: "bg-indigo-500",
    lessons: [
      {
        id: "python-1",
        title: "Variables & Data Types",
        estimatedMinutes: 20,
        videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
        content: `In Python, variables are containers for storing data values. Unlike many other programming languages, Python has no command for declaring a variable — a variable is created the moment you first assign a value to it. For example, \`x = 5\` creates an integer variable, while \`name = "Alice"\` creates a string variable.

Python has several built-in data types: integers (\`int\`) for whole numbers, floats (\`float\`) for decimal numbers, strings (\`str\`) for text, booleans (\`bool\`) for True/False values, and more. Python is dynamically typed, which means you don't need to declare the type of a variable — Python figures it out automatically based on the value you assign.

Type conversion (also called casting) is an important concept. You can convert between types using built-in functions: \`int("42")\` converts a string to integer, \`str(3.14)\` converts a float to string, and \`float(7)\` converts an integer to float. Understanding data types is the foundation upon which all Python programming is built.`,
      },
      {
        id: "python-2",
        title: "Control Flow",
        estimatedMinutes: 25,
        content: `Control flow refers to the order in which individual statements, instructions, or function calls are executed. Python provides conditional statements (\`if\`, \`elif\`, \`else\`) and loops (\`for\`, \`while\`) to control the flow of execution in your programs.

The \`if\` statement evaluates a condition and executes a block of code if the condition is True. You can chain multiple conditions using \`elif\` (else if) and provide a fallback with \`else\`. Python uses indentation (typically 4 spaces) to define code blocks — this is a core feature of Python syntax that makes code visually clean.

Loops allow you to repeat code. The \`for\` loop iterates over a sequence (like a list or range), while the \`while\` loop continues executing as long as a condition remains True. You can use \`break\` to exit a loop early, \`continue\` to skip the rest of the current iteration, and \`pass\` as a placeholder when no action is required.`,
      },
      {
        id: "python-3",
        title: "Functions",
        estimatedMinutes: 30,
        content: `Functions are reusable blocks of code that perform a specific task. In Python, you define a function using the \`def\` keyword, followed by the function name and parentheses. Functions can accept parameters (inputs) and return values (outputs) using the \`return\` statement.

One of Python's powerful features is flexible argument handling. You can define functions with default parameter values, accept any number of positional arguments with \`*args\`, and any number of keyword arguments with \`**kwargs\`. This makes Python functions extremely adaptable to different use cases.

Python also supports lambda functions — small anonymous functions defined with the \`lambda\` keyword. These are particularly useful when you need a simple function for a short period, such as when sorting a list by a custom key or passing a function as an argument. Understanding functions is essential for writing modular, maintainable code.`,
      },
      {
        id: "python-4",
        title: "Lists & Dictionaries",
        estimatedMinutes: 35,
        content: `Lists and dictionaries are two of Python's most important built-in data structures. A list is an ordered, mutable collection of items that can hold values of different types. You can create a list with square brackets: \`fruits = ["apple", "banana", "cherry"]\`. Lists support operations like appending, removing, slicing, and sorting.

List comprehensions are a concise way to create lists based on existing sequences or ranges. For example, \`[x**2 for x in range(10)]\` creates a list of squares from 0 to 81. This Pythonic approach to list creation is both readable and efficient.

Dictionaries store key-value pairs and are ideal for representing structured data. Created with curly braces: \`person = {"name": "Alice", "age": 30}\`. Dictionaries are unordered in Python versions before 3.7, but maintain insertion order in Python 3.7+. You can access values by key, add new key-value pairs, remove entries, and iterate over keys, values, or both simultaneously.`,
      },
      {
        id: "python-5",
        title: "File I/O",
        estimatedMinutes: 30,
        content: `File Input/Output (I/O) allows your Python programs to read from and write to files on the filesystem. The built-in \`open()\` function is used to open files. It accepts the filename and a mode parameter: \`'r'\` for reading, \`'w'\` for writing (overwrites), \`'a'\` for appending, and \`'b'\` for binary mode.

The recommended way to work with files in Python is using the \`with\` statement (context manager). This ensures the file is properly closed after use, even if an exception occurs: \`with open('data.txt', 'r') as f: content = f.read()\`. Common methods include \`read()\` for the entire content, \`readline()\` for one line, and \`readlines()\` for a list of lines.

For structured data, Python's \`csv\` module makes reading and writing CSV files straightforward. For JSON data, the \`json\` module provides \`json.load()\` and \`json.dump()\` for parsing and serializing. Exception handling with \`try/except\` blocks is important when working with files to gracefully handle scenarios like missing files or permission errors.`,
      },
    ],
  },
  {
    id: "world-history",
    title: "World History 101",
    subject: "History",
    difficulty: "Beginner",
    estimatedTime: "4 hours",
    description:
      "Journey through the sweep of human civilization — from the earliest societies to the dawn of the modern era. This course explores how great empires rose and fell, how ideas spread across continents, and how the past shaped the world we live in today.",
    thumbnailColor: "bg-amber-500",
    lessons: [
      {
        id: "history-1",
        title: "Ancient Civilizations",
        estimatedMinutes: 45,
        videoUrl: "https://www.youtube.com/embed/EZGDtCGFOwM",
        content: `The story of human civilization begins around 10,000 BCE when nomadic hunter-gatherer societies began transitioning to settled agricultural communities. This Neolithic Revolution transformed human life fundamentally — stable food supplies allowed populations to grow, specialization of labor to emerge, and complex social structures to develop.

The earliest known civilizations arose independently in four river valleys: Mesopotamia (modern Iraq) between the Tigris and Euphrates rivers, Egypt along the Nile, the Indus Valley (modern Pakistan and India), and the Yellow River valley in China. These "cradles of civilization" shared common features: agriculture, writing systems, organized religion, trade networks, and centralized governance.

Mesopotamia's Sumer is often cited as the world's first civilization, producing the earliest writing (cuneiform script), the first codified laws (Hammurabi's Code), and early developments in mathematics and astronomy. Ancient Egypt, lasting over 3,000 years, created enduring monuments like the pyramids and sphinx, developed hieroglyphic writing, and built a sophisticated bureaucratic state centered on divine kingship.`,
      },
      {
        id: "history-2",
        title: "The Roman Empire",
        estimatedMinutes: 50,
        content: `Rome began as a small city-state on the Tiber River in central Italy around the 8th century BCE. Through centuries of military conquest, diplomatic skill, and institutional innovation, it grew into an empire that at its height controlled the Mediterranean world from Britain to Mesopotamia — governing an estimated 70 million people.

The Roman Republic (509–27 BCE) was governed by elected officials and the Senate, developing many principles of republican government that would influence later democracies. After a century of civil wars, Julius Caesar's heir Octavian became Emperor Augustus, ushering in the Pax Romana — two centuries of relative peace and prosperity during which Roman culture, law, and infrastructure flourished.

The Roman Empire's legacy is immense. Roman law forms the basis of legal systems across Europe and Latin America. The Romance languages (Spanish, French, Italian, Portuguese, Romanian) all descended from Latin. Roman engineering achievements — aqueducts, roads, domes — pushed architectural boundaries. Christianity, which spread throughout the empire, would shape Western civilization for millennia. The Western Roman Empire fell in 476 CE, but the Eastern (Byzantine) Empire continued until 1453 CE.`,
      },
      {
        id: "history-3",
        title: "The Middle Ages",
        estimatedMinutes: 55,
        content: `The Middle Ages (approximately 500–1500 CE) is the period between the fall of the Western Roman Empire and the beginning of the Renaissance. Often mischaracterized as a "Dark Age," this era was actually a time of significant cultural, intellectual, and economic development in Europe and beyond.

Feudalism structured medieval European society: kings granted land (fiefs) to nobles in exchange for military service, who in turn granted land to knights, who protected serfs working the land. The Catholic Church wielded enormous power — controlling education, providing social services, and influencing political decisions. Monasteries preserved classical knowledge and fueled the development of universities.

The Islamic Golden Age (8th–14th centuries) was contemporary with the European Middle Ages. Scholars in cities like Baghdad, Cairo, and Córdoba made advances in mathematics, astronomy, medicine, and philosophy that would later transform European thought during the Renaissance. The Crusades (1095–1291) brought these worlds into contact — sometimes violently — but also facilitated the exchange of knowledge and goods.`,
      },
      {
        id: "history-4",
        title: "The Renaissance",
        estimatedMinutes: 45,
        content: `The Renaissance ("rebirth") was a cultural and intellectual movement that began in Italy in the 14th century and spread across Europe through the 17th century. It marked a renewed interest in the art, literature, and philosophy of classical antiquity, and a shift toward humanism — an emphasis on human potential, individual achievement, and rational thought.

Italian city-states like Florence, Venice, and Milan became centers of Renaissance culture, supported by wealthy merchant-patrons like the Medici family. Artists including Leonardo da Vinci, Michelangelo, and Raphael created masterpieces that still define Western artistic ideals. Writers like Dante, Petrarch, and Machiavelli explored the human condition in new, secular terms.

Gutenberg's printing press (c. 1450) revolutionized the spread of ideas, enabling mass literacy and making books affordable. This technology was crucial to both the Renaissance and the Protestant Reformation, as Martin Luther's critiques of the Catholic Church spread rapidly across Europe. The Renaissance fundamentally reoriented European civilization toward individualism, scientific inquiry, and secular humanism.`,
      },
      {
        id: "history-5",
        title: "Industrial Revolution",
        estimatedMinutes: 50,
        content: `The Industrial Revolution, beginning in Britain around 1760, transformed human society more rapidly and profoundly than any previous development in history. The shift from hand production to machine manufacturing, powered by coal and steam, created entirely new ways of living and working that spread from Britain across Europe, North America, and eventually the world.

Key innovations included James Watt's improved steam engine (1769), which powered factories and locomotives; the spinning jenny and power loom, which mechanized textile production; and the development of iron and steel production. By the 1830s, railways connected British cities, dramatically reducing travel times and transforming commerce.

The social consequences were vast and often painful. Factory conditions were dangerous; child labor was common; cities grew rapidly without planning, creating overcrowded, disease-ridden slums. Yet real wages eventually rose, and the middle class expanded. The Industrial Revolution accelerated urbanization, created the modern working class, fueled imperialism as nations sought resources and markets, and ultimately generated the wealth that funded modern education, medicine, and science.`,
      },
    ],
  },
  {
    id: "basic-algebra",
    title: "Basic Algebra",
    subject: "Math",
    difficulty: "Beginner",
    estimatedTime: "2 hours",
    description:
      "Build a solid foundation in algebra, the language of mathematics. From solving your first equation to graphing lines and tackling quadratics, this course gives you the tools to think logically and solve problems systematically.",
    thumbnailColor: "bg-blue-500",
    lessons: [
      {
        id: "algebra-1",
        title: "Numbers & Operations",
        estimatedMinutes: 20,
        content: `Mathematics begins with numbers. The number system can be understood as a hierarchy: natural numbers (1, 2, 3...), whole numbers (0, 1, 2, 3...), integers (...-2, -1, 0, 1, 2...), rational numbers (fractions and terminating decimals), and real numbers (including irrational numbers like π and √2). Understanding where different numbers fit helps you choose the right approach for different problems.

The four basic arithmetic operations — addition, subtraction, multiplication, and division — follow specific rules when applied to positive and negative numbers. When multiplying or dividing two negative numbers, the result is positive. The order of operations (PEMDAS/BODMAS) determines which operations to perform first: Parentheses, Exponents, Multiplication/Division (left to right), Addition/Subtraction (left to right).

Properties of real numbers are fundamental algebraic rules: the commutative property (a + b = b + a), associative property ((a + b) + c = a + (b + c)), distributive property (a(b + c) = ab + ac), and the identity and inverse properties. Mastering these properties allows you to simplify complex expressions and recognize equivalent forms.`,
      },
      {
        id: "algebra-2",
        title: "Solving Equations",
        estimatedMinutes: 30,
        content: `An equation is a mathematical statement that two expressions are equal. Solving an equation means finding the value(s) of the unknown variable(s) that make the equation true. The golden rule of equation solving: whatever you do to one side, you must do to the other side.

Linear equations in one variable (like 3x + 5 = 14) are solved by isolating the variable using inverse operations. Work systematically: eliminate constants first (subtract 5 from both sides to get 3x = 9), then eliminate coefficients (divide both sides by 3 to get x = 3). Always check your answer by substituting it back into the original equation.

Multi-step equations and equations with variables on both sides require additional steps but follow the same principles. When dealing with equations containing fractions, multiply both sides by the least common denominator to clear the fractions. Equations with absolute values require splitting into two cases: one where the expression inside is positive, and one where it's negative.`,
      },
      {
        id: "algebra-3",
        title: "Inequalities",
        estimatedMinutes: 25,
        content: `Inequalities are like equations, but instead of an equals sign, they use <, >, ≤, or ≥. The solution to an inequality is typically a range of values rather than a single value. For example, x > 3 means any value greater than 3 is a solution.

Solving inequalities follows similar steps to solving equations, with one crucial difference: when you multiply or divide both sides by a negative number, you must flip the inequality sign. This is a common source of errors. For instance, if -2x > 6, dividing both sides by -2 gives x < -3 (sign flipped).

Solutions to inequalities can be represented in three ways: using inequality notation (x ≥ -4), interval notation ([-4, ∞)), or graphically on a number line (with a filled dot for ≥ or ≤, and an open dot for > or <). Compound inequalities combine two inequalities using "and" (intersection) or "or" (union), and are represented as intervals on the number line.`,
      },
      {
        id: "algebra-4",
        title: "Graphing Lines",
        estimatedMinutes: 30,
        content: `Every linear equation in two variables (x and y) corresponds to a straight line on the coordinate plane. The coordinate plane consists of a horizontal x-axis and a vertical y-axis, meeting at the origin (0, 0). Any point can be described by an ordered pair (x, y).

The slope of a line measures its steepness and direction. Slope (m) = rise/run = (y₂ - y₁)/(x₂ - x₁). A positive slope goes up from left to right; a negative slope goes down; zero slope is horizontal; undefined slope is vertical. The slope-intercept form y = mx + b makes graphing easy: m is the slope, and b is where the line crosses the y-axis.

To graph a line in slope-intercept form: plot the y-intercept (0, b), then use the slope to find a second point (rise over run from the y-intercept), and connect the two points with a straight line. Standard form (Ax + By = C) is useful for finding intercepts quickly: set y = 0 to find the x-intercept, and x = 0 for the y-intercept. Parallel lines have the same slope; perpendicular lines have slopes that are negative reciprocals.`,
      },
      {
        id: "algebra-5",
        title: "Quadratics",
        estimatedMinutes: 35,
        content: `A quadratic equation has the form ax² + bx + c = 0, where a ≠ 0. Unlike linear equations, quadratics can have zero, one, or two solutions (called roots or zeros). The graph of a quadratic equation is a parabola — a U-shaped curve that opens upward if a > 0 or downward if a < 0.

There are three main methods for solving quadratic equations. Factoring: rewrite ax² + bx + c as a product of two binomials and set each factor equal to zero. The quadratic formula: x = (-b ± √(b² - 4ac)) / 2a — this works for any quadratic. Completing the square: manipulate the equation into the form (x - h)² = k, then solve.

The discriminant (b² - 4ac) tells you the nature of the solutions without fully solving: if positive, there are two real solutions; if zero, one repeated real solution; if negative, two complex (non-real) solutions. The vertex of the parabola is at x = -b/2a, and the vertex form y = a(x - h)² + k reveals the vertex (h, k) directly, making it easy to graph.`,
      },
    ],
  },
  {
    id: "intro-biology",
    title: "Introduction to Biology",
    subject: "Science",
    difficulty: "Intermediate",
    estimatedTime: "3.5 hours",
    description:
      "Explore the science of life — from the molecular machinery inside a single cell to the complex web of ecosystems spanning the planet. Gain a deep appreciation for how living things work, evolve, and interact with their environment.",
    thumbnailColor: "bg-green-500",
    lessons: [
      {
        id: "bio-1",
        title: "Cell Structure",
        estimatedMinutes: 40,
        videoUrl: "https://www.youtube.com/embed/URUJD5NEXC8",
        content: `The cell is the fundamental unit of life. All living organisms are composed of one or more cells. Robert Hooke first described cells in 1665 when he observed cork under a microscope, but it was Schleiden and Schwann who formalized the cell theory in 1838-39: all living things are made of cells, cells are the basic unit of life, and all cells come from pre-existing cells.

Cells are broadly divided into two types. Prokaryotic cells (bacteria and archaea) lack a nucleus and membrane-bound organelles — their genetic material floats freely in the cytoplasm. Eukaryotic cells (plants, animals, fungi, and protists) have a nucleus enclosed by a membrane, along with numerous specialized organelles. The mitochondria generate energy through cellular respiration; ribosomes synthesize proteins; the endoplasmic reticulum and Golgi apparatus process and transport proteins; lysosomes handle waste.

The plasma membrane is a phospholipid bilayer that controls what enters and leaves the cell. Its fluid mosaic model describes a dynamic structure where proteins float within the lipid bilayer. Transport across the membrane can be passive (diffusion, osmosis) requiring no energy, or active (requiring ATP). Plant cells also have a rigid cell wall made of cellulose, large central vacuoles, and chloroplasts for photosynthesis.`,
      },
      {
        id: "bio-2",
        title: "DNA & Genetics",
        estimatedMinutes: 45,
        content: `Deoxyribonucleic acid (DNA) is the molecule that carries the genetic information in all living organisms. Its double helix structure, discovered by Watson and Crick in 1953 (building on Franklin's X-ray crystallography work), consists of two complementary strands of nucleotides — each containing a sugar (deoxyribose), a phosphate group, and one of four nitrogen bases: adenine (A), thymine (T), guanine (G), and cytosine (C).

The base pairing rules are fundamental: A always pairs with T, and G always pairs with C. This complementarity ensures that when DNA is copied (replicated), each strand serves as a template for a new strand, maintaining genetic information across cell divisions. Genes are specific sequences of DNA that code for proteins, which carry out virtually all functions in the cell.

Genetics is the study of how traits are inherited. Gregor Mendel's experiments with pea plants in the 1860s established the basic principles: genes come in pairs (one from each parent), some alleles are dominant and mask recessive ones, and the alleles for different traits are inherited independently. Modern genetics extends these principles: incomplete dominance, codominance, polygenic inheritance, gene linkage, and epigenetics all demonstrate that inheritance is far more complex than Mendel envisioned.`,
      },
      {
        id: "bio-3",
        title: "Evolution",
        estimatedMinutes: 45,
        content: `Charles Darwin's theory of evolution by natural selection, published in "On the Origin of Species" (1859), is the unifying theory of biology. It explains how the diversity of life on Earth arose through descent with modification over billions of years. Darwin proposed that heritable variation exists in populations, organisms with advantageous traits survive and reproduce more successfully, and over time, advantageous traits become more common in the population.

The modern synthesis combines Darwin's natural selection with Mendelian genetics and our understanding of mutations. Mutations — random changes in DNA — are the ultimate source of new genetic variation. Most mutations are neutral or harmful, but occasionally a mutation provides an advantage. Sexual reproduction shuffles existing genetic variation in new combinations each generation, accelerating the pace of potential adaptation.

Evidence for evolution is overwhelming and comes from multiple independent sources: the fossil record showing gradual changes over time; comparative anatomy revealing homologous structures (same origin, different function) in related species; molecular biology showing that species sharing common ancestors have more similar DNA; biogeography showing species distributions that make sense only in light of evolutionary history; and direct observation of evolution in bacteria, viruses, insects, and many other organisms.`,
      },
      {
        id: "bio-4",
        title: "Ecosystems",
        estimatedMinutes: 40,
        content: `An ecosystem consists of all living organisms (the biotic community) in an area together with the non-living (abiotic) components of their environment — soil, water, temperature, light. Ecosystems range from a small pond to the entire Amazon rainforest. Understanding ecosystems requires grasping how energy flows and how matter cycles through them.

Energy flows in one direction through ecosystems. The sun is the primary energy source for most life on Earth. Producers (plants, algae, cyanobacteria) capture solar energy through photosynthesis and convert it to chemical energy stored in organic molecules. Consumers eat producers or other consumers to obtain energy; decomposers break down dead organic matter. At each trophic level, roughly 90% of energy is lost as heat, which is why food chains rarely exceed 4-5 levels.

Unlike energy, matter cycles through ecosystems repeatedly in biogeochemical cycles. The carbon cycle tracks carbon as it moves between the atmosphere, living organisms, soil, and oceans. The nitrogen cycle is vital because nitrogen is essential for proteins and DNA, but most organisms cannot use atmospheric N₂ directly — they depend on nitrogen-fixing bacteria. Human activities have significantly disrupted these cycles: burning fossil fuels accelerates the carbon cycle, while synthetic fertilizers have profoundly altered the nitrogen cycle.`,
      },
      {
        id: "bio-5",
        title: "Human Body Systems",
        estimatedMinutes: 50,
        content: `The human body is organized into organ systems — groups of organs that work together to perform specific functions. The eleven major organ systems are: integumentary (skin), skeletal, muscular, nervous, endocrine, cardiovascular, lymphatic/immune, respiratory, digestive, urinary, and reproductive. These systems are highly integrated; disruption in one often affects others.

The cardiovascular system circulates blood throughout the body, delivering oxygen and nutrients to cells while removing carbon dioxide and waste products. The heart pumps blood through about 100,000 km of blood vessels. The respiratory system brings oxygen into the body and removes carbon dioxide — the diaphragm's rhythmic contractions drive breathing, and gas exchange occurs across the thin walls of alveoli in the lungs.

The nervous system is the body's command center, coordinating responses to internal and external stimuli. The brain's ~86 billion neurons form incredibly complex networks enabling thought, memory, emotion, and all body control. The endocrine system complements the nervous system through hormones — chemical messengers that travel through the bloodstream to regulate growth, metabolism, reproduction, and many other processes. Understanding these systems is essential for medicine, public health, and developing treatments for disease.`,
      },
    ],
  },
  {
    id: "spanish-beginners",
    title: "Spanish for Beginners",
    subject: "Languages",
    difficulty: "Beginner",
    estimatedTime: "2.5 hours",
    description:
      "Begin your Spanish journey with confidence. From your first greetings to ordering food and navigating travel, this course gives you practical, real-world Spanish skills and a foundation for continued learning.",
    thumbnailColor: "bg-purple-500",
    lessons: [
      {
        id: "spanish-1",
        title: "Greetings & Introductions",
        estimatedMinutes: 20,
        videoUrl: "https://www.youtube.com/embed/OEvQWI3h2cY",
        content: `Learning to greet people is the first step in any language. In Spanish, the appropriate greeting depends on the time of day: "Buenos días" (Good morning) is used until about noon, "Buenas tardes" (Good afternoon/evening) from noon until dusk, and "Buenas noches" (Good night/evening) after dark. A versatile and informal option is simply "Hola" (Hi/Hello), which works any time.

Introducing yourself follows a simple pattern: "Me llamo [name]" (My name is...) or "Soy [name]" (I am...). To ask someone's name: "¿Cómo te llamas?" (informal, What's your name?) or "¿Cómo se llama usted?" (formal). Spanish has two forms of "you": "tú" (informal, used with friends, family, children) and "usted" (formal, used with strangers, elderly people, or in professional settings). Getting this distinction right is an important part of Spanish social etiquette.

Essential pleasantries include: "Por favor" (please), "Gracias" (thank you), "De nada" (you're welcome), "Lo siento" (I'm sorry), and "Con permiso" (excuse me, when passing through). Learning these phrases immediately makes you more polite and approachable. "¿Cómo estás?" (informal) or "¿Cómo está usted?" (formal) means "How are you?" Common responses include "Muy bien, gracias" (Very well, thank you) and "Así, así" (So-so).`,
      },
      {
        id: "spanish-2",
        title: "Numbers & Colors",
        estimatedMinutes: 25,
        content: `Spanish numbers follow logical patterns once you learn the basics. The numbers 1-15 must be memorized individually: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince. From 16 to 29, numbers follow a combined pattern: dieciséis (diez + seis), diecisiete, etc. From 30 onwards, numbers follow the pattern: treinta y uno, treinta y dos, and so on.

The tens are: veinte (20), treinta (30), cuarenta (40), cincuenta (50), sesenta (60), setenta (70), ochenta (80), noventa (90), cien/ciento (100). Note that "cien" is used when counting exactly 100, while "ciento" is used in compound numbers like ciento uno (101). For hundreds: doscientos, trescientos, cuatrocientos, quinientos, seiscientos, setecientos, ochocientos, novecientos, mil (1000).

Colors in Spanish are adjectives and must agree in gender and number with the noun they describe. The basic colors: rojo/roja (red), azul (blue), verde (green), amarillo/amarilla (yellow), negro/negra (black), blanco/blanca (white), gris (gray), marrón (brown), naranja (orange), rosa (pink), morado/morada (purple). Adjective agreement is fundamental to Spanish grammar — un coche rojo (a red car, masculine) but una casa roja (a red house, feminine).`,
      },
      {
        id: "spanish-3",
        title: "Food & Drink",
        estimatedMinutes: 30,
        content: `Food vocabulary is essential for everyday life in a Spanish-speaking country. Common foods include: el pan (bread), la carne (meat), el pollo (chicken), el pescado (fish), las verduras (vegetables), las frutas (fruits), el arroz (rice), los frijoles/las judías (beans), la ensalada (salad), and la sopa (soup). At the market: ¿Cuánto cuesta? (How much does it cost?) and Me gustaría medio kilo de... (I would like half a kilo of...) are essential phrases.

In a restaurant, key phrases include: Una mesa para dos, por favor (A table for two, please), La carta/El menú, por favor (The menu, please), Quisiera pedir... (I would like to order...), ¿Qué recomienda? (What do you recommend?), La cuenta, por favor (The bill, please), and ¿Está incluido el servicio? (Is service included?). Understanding the difference between desayuno (breakfast), almuerzo/comida (lunch), and cena (dinner) helps you order at the right time.

Drinks: el agua (water), el café (coffee), el té (tea), la leche (milk), el jugo/zumo (juice), la cerveza (beer), el vino (wine). "Con" and "sin" are useful prepositions: un café con leche (coffee with milk), agua sin gas (still water). Dietary needs: Soy vegetariano/a (I'm vegetarian), Soy alérgico/a a los cacahuetes (I'm allergic to peanuts). Spanish food culture varies enormously across regions — exploring it is one of the great pleasures of learning the language.`,
      },
      {
        id: "spanish-4",
        title: "Travel Phrases",
        estimatedMinutes: 30,
        content: `Navigating transportation is crucial when traveling. At a train station or airport: ¿Dónde está la estación de tren/el aeropuerto? (Where is the train station/airport?), Un billete/boleto de ida y vuelta a [city], por favor (A round-trip ticket to [city], please), ¿A qué hora sale el tren? (What time does the train leave?), ¿De qué andén? (From which platform?).

Getting around the city: ¿Cómo llego a...? (How do I get to...?), Gire a la izquierda/derecha (Turn left/right), Siga todo recto (Go straight ahead), Está a dos cuadras (It's two blocks away), ¿Hay una parada de metro cerca? (Is there a metro stop nearby?). When asking for directions, listen for: al final de la calle (at the end of the street), en la esquina (on the corner), enfrente de (opposite/in front of), al lado de (next to).

At a hotel: Tengo una reserva a nombre de... (I have a reservation under the name...), ¿A qué hora es el check-out? (What time is check-out?), ¿Hay wifi? (Is there WiFi?), Mi habitación no tiene agua caliente (My room doesn't have hot water). Emergency phrases: ¡Ayuda! (Help!), Llame a la policía (Call the police), Necesito un médico (I need a doctor), ¿Dónde está el hospital más cercano? (Where is the nearest hospital?).`,
      },
      {
        id: "spanish-5",
        title: "Verb Conjugation",
        estimatedMinutes: 35,
        content: `Spanish verbs are the heart of the language, and conjugation — changing the verb form to match the subject — is essential to master. Regular verbs follow predictable patterns based on their infinitive ending: -ar (hablar, to speak), -er (comer, to eat), or -ir (vivir, to live). In the present tense, each verb form corresponds to a specific subject pronoun.

For -ar verbs like hablar: yo hablo (I speak), tú hablas (you speak), él/ella habla (he/she speaks), nosotros hablamos (we speak), vosotros habláis (you all speak, Spain), ellos/ellas/ustedes hablan (they/you all speak). Note that subject pronouns are often omitted in Spanish because the verb ending indicates the subject. For -er verbs: como, comes, come, comemos, coméis, comen. For -ir verbs: vivo, vives, vive, vivimos, vivís, viven.

Irregular verbs are common among the most frequently used verbs. "Ser" (to be, permanent) and "estar" (to be, temporary) are both irregular and have distinct uses — a fundamental distinction unique to Spanish. "Tener" (to have), "ir" (to go), "poder" (can/to be able to), "querer" (to want), and "hacer" (to do/make) are essential irregular verbs to learn early. Regular practice with real sentences is the most effective way to internalize verb conjugation.`,
      },
    ],
  },
  {
    id: "data-structures",
    title: "Data Structures",
    subject: "Programming",
    difficulty: "Intermediate",
    estimatedTime: "4 hours",
    description:
      "Master the building blocks of efficient software. Understanding data structures is what separates good programmers from great ones — learn how to choose and implement the right structure for every problem.",
    thumbnailColor: "bg-indigo-600",
    lessons: [
      {
        id: "ds-1",
        title: "Arrays & Linked Lists",
        estimatedMinutes: 45,
        videoUrl: "https://www.youtube.com/embed/DuDz6B4cqVc",
        content: `Arrays are the simplest and most widely used data structure. An array is a collection of elements stored in contiguous memory locations, accessible by index. Arrays offer O(1) time complexity for access (given an index) but O(n) for search in unsorted arrays, O(n) for insertion and deletion in the middle. They are ideal when you need fast random access and know the size in advance.

A linked list is a linear data structure where each element (node) contains the data and a reference (pointer) to the next node. Unlike arrays, linked lists don't require contiguous memory — nodes can be scattered throughout memory. This makes insertion and deletion O(1) if you have a reference to the node, but access is O(n) since you must traverse from the head. A doubly linked list adds a pointer to the previous node, enabling O(1) deletion given a node reference.

When to use each: arrays are better when you need fast random access, know the size, or need cache-friendly iteration. Linked lists shine when you need frequent insertions/deletions at the beginning or middle, don't know the size in advance, or are implementing other data structures like stacks, queues, or hash table chaining. Both have their place in a programmer's toolkit, and real-world programs often use both.`,
      },
      {
        id: "ds-2",
        title: "Stacks & Queues",
        estimatedMinutes: 40,
        content: `A stack is a Last-In-First-Out (LIFO) data structure — think of a stack of plates. The two primary operations are push (add to top) and pop (remove from top), both O(1). Peek/top lets you see the top element without removing it. Stacks are implemented using arrays or linked lists. They're used for: undo/redo functionality, browser history, expression evaluation (parsing parentheses), function call management (the call stack), and depth-first search.

A queue is a First-In-First-Out (FIFO) data structure — like a line at a store. Primary operations are enqueue (add to back) and dequeue (remove from front), both O(1) with proper implementation. Queues are used for: breadth-first search, task scheduling, print spooling, message queues in distributed systems, and buffering data streams. A deque (double-ended queue) supports efficient insertion and deletion at both ends.

A priority queue is a variant where each element has a priority, and elements are served highest-priority-first. It's typically implemented with a heap data structure, giving O(log n) insertion and deletion but O(1) peek at the highest priority element. Priority queues are essential for Dijkstra's shortest path algorithm, A* search, and many scheduling problems. Understanding which variant to use dramatically impacts the performance and clarity of your solutions.`,
      },
      {
        id: "ds-3",
        title: "Trees",
        estimatedMinutes: 50,
        content: `A tree is a hierarchical data structure consisting of nodes connected by edges, with a root node at the top and leaf nodes at the bottom. Unlike linear structures, trees branch — each node can have multiple children, but every node (except the root) has exactly one parent. Trees model hierarchical relationships naturally: file systems, organizational charts, HTML DOM, and family trees are all tree structures.

A binary tree is one where each node has at most two children (left and right). A binary search tree (BST) adds the invariant that all left descendants are less than the node, and all right descendants are greater. This enables O(log n) search, insertion, and deletion in a balanced tree — much faster than O(n) for arrays. Traversals visit all nodes in a specific order: inorder (left, root, right) gives sorted output for BSTs; preorder and postorder have other applications.

Balanced trees like AVL trees and Red-Black trees maintain balance automatically, ensuring O(log n) operations even in worst-case scenarios. Without balancing, a BST can degenerate into essentially a linked list if elements are inserted in sorted order. Heaps are a special tree-based structure where parent nodes are always ≥ (max-heap) or ≤ (min-heap) their children — used in priority queues and heapsort. Tries (prefix trees) are specialized trees that excel at string operations like autocomplete.`,
      },
      {
        id: "ds-4",
        title: "Hash Tables",
        estimatedMinutes: 45,
        content: `A hash table (also called a hash map or dictionary) maps keys to values for efficient lookup. At its core, a hash function converts a key into an index in an array, where the corresponding value is stored. The ideal hash function distributes keys uniformly across the array, is deterministic (same key always produces same hash), and is fast to compute. When implemented well, hash tables provide average O(1) time complexity for insertion, deletion, and lookup.

Collisions — when two keys hash to the same index — are inevitable and must be handled. Chaining stores a linked list at each array index; all keys that hash to the same index are stored in the list. Open addressing probes for the next available slot using linear probing, quadratic probing, or double hashing. The load factor (number of entries / array size) determines performance; most implementations resize when the load factor exceeds a threshold (commonly 0.75).

Hash tables are among the most useful data structures in practice. They're used to implement sets, caches, symbol tables in compilers, database indexes, and counting frequencies. Python's dict and set, JavaScript's Object and Map, and Java's HashMap are all hash table implementations. The trade-offs: hash tables use more memory than sorted arrays, don't maintain order (unless using a LinkedHashMap), and in worst-case scenarios (all keys collide) degrade to O(n). Understanding these trade-offs helps you make informed choices.`,
      },
      {
        id: "ds-5",
        title: "Graphs",
        estimatedMinutes: 50,
        content: `A graph is a collection of vertices (nodes) connected by edges. Unlike trees, graphs can have cycles, disconnected components, and edges pointing in any direction. Graphs are the most general data structure and model an enormous variety of real-world problems: social networks, road maps, computer networks, dependency graphs, recommendation systems, and more.

Graphs can be directed (edges have a direction, like one-way streets) or undirected (edges go both ways). They can be weighted (edges have values, like distances) or unweighted. Two common representations: an adjacency matrix (2D array where matrix[i][j] = 1 if there's an edge from i to j) uses O(V²) space but offers O(1) edge lookup; an adjacency list (array of lists, one per vertex) uses O(V + E) space and is more efficient for sparse graphs.

Key graph algorithms include: BFS (Breadth-First Search) — visits all neighbors before going deeper, finds shortest paths in unweighted graphs; DFS (Depth-First Search) — explores as far as possible before backtracking, useful for topological sort and detecting cycles. Dijkstra's algorithm finds shortest paths in weighted graphs. Spanning tree algorithms (Prim's, Kruskal's) find minimum-cost trees connecting all vertices. Understanding these algorithms opens up solutions to some of the most challenging and interesting problems in computer science.`,
      },
    ],
  },
];

export function getAllLessons(): Array<{ lesson: Lesson; course: Course }> {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ lesson, course })),
  );
}

export function getLessonById(
  lessonId: string,
): { lesson: Lesson; course: Course } | undefined {
  return getAllLessons().find(({ lesson }) => lesson.id === lessonId);
}

export function getCourseById(courseId: string): Course | undefined {
  return courses.find((c) => c.id === courseId);
}
