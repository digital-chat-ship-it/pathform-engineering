// The field index connects each field to one project and its quiz answers.
const fields = [
  {
    name:"Mechanical", icon:"cog", summary:"Machines, motion and robotics.",
    work:"Design moving parts and test how they handle forces. On a robot team, you might change the shape of the gripper so it can pick up a box without denting it.",
    route:["Learn how pushes and pulls make things turn. Start with a door handle or a bicycle pedal.","Practise drawing a part from the top, front and side. Try a computer-aided design (CAD) tool when you’re ready.","Look for mechanical engineering programs with workshops or robotics teams. Compare courses in mechanics, materials and manufacturing."],
    roles:"Mechanical designer, manufacturing engineer, robotics engineer",
    project:"Balance a lever", minutes:20, goal:"Find out how distance changes the force needed to balance a load.", materials:"A ruler, a pencil, tape and three identical coins.",
    steps:["Tape the pencil to a table and lay the ruler across it. Slide the ruler until it balances. Mark that pivot point.","Put two coins 5 cm to the left of the pivot. Predict where one coin should sit on the right.","Slide the single coin until the ruler balances. Record both distances from the pivot.","Move the pair to 4 cm from the pivot. Predict, repeat and compare."],
    takeaway:"A turning effect, or torque, depends on force and distance from the pivot. In this setup one coin needs roughly twice the distance of two coins. How close was your result?"
  },
  {
    name:"Civil", icon:"bridge", summary:"Bridges, buildings and cities.",
    work:"Plan structures and public infrastructure. A footbridge design has to fit the site, carry people and stay within a budget. A civil engineer checks how loads travel through the structure to the ground.",
    route:["Sketch a simple bridge and label the deck, supports and loads.","Explore forces and geometry. Compare a flat sheet with one folded into a beam.","Look for civil engineering programs with structural design and fieldwork. Ask about placements on construction or transportation teams."],
    roles:"Structural engineer, transportation planner, water resources engineer",
    project:"Build a paper bridge", minutes:25, goal:"Span a gap with one sheet of paper and increase the load it can carry.", materials:"Two similar books, a ruler, two sheets of the same paper and a handful of identical coins.",
    steps:["Set the books on a table with a 15 cm gap. Lay one sheet across them.","Add coins one at a time at the centre. Record the largest number it holds for five seconds without touching the table.","Fold the other sheet back and forth like a fan, with creases running from one book to the other. Keep the gap the same.","Repeat the coin test. Try a different fold depth and compare your results."],
    takeaway:"Folds move some paper farther from the middle of the beam’s thickness, which can make bending harder. Which shape worked best for the same amount of paper?"
  },
  {
    name:"Electrical", icon:"bolt", summary:"Circuits, electronics and power.",
    work:"Design systems that move electrical energy or carry information. On a robot, you might choose a sensor that tells a motor when to stop turning.",
    route:["Learn the difference between voltage, current and resistance using a virtual circuit.","Compare switches, bulbs and sensors. Draw a circuit and predict what happens when the switch opens.","Browse electrical engineering programs. Compare options in power, electronics, communications and control systems."],
    roles:"Electronics designer, power systems engineer, controls engineer",
    project:"Light a virtual bulb", minutes:15, goal:"Make a working switch in a circuit simulator. No electrical parts are needed.", materials:"A web browser and the PhET circuit simulator.", resource:2,
    steps:["Open the simulation and choose Intro. Move one battery, a bulb and a switch onto the canvas.","Use virtual wires to make a loop from one battery terminal through the switch and bulb, then back to the other terminal.","Close the switch. If the bulb stays dark, look at each connection and check for gaps.","Predict what happens when you open the switch. Try it, then sketch the complete loop."],
    takeaway:"Current needs a complete path. Opening a switch breaks that path. What happened when you closed the switch again?"
  },
  {
    name:"Software", icon:"code", summary:"Code, apps and digital systems.",
    work:"Turn a need into a program, then check how it behaves when people use it. On a robot team, you could write the rules that tell the gripper which box to pick up.",
    route:["Choose a tiny problem. Describe the inputs, the output and the steps in everyday words.","Learn variables, decisions and loops in one language, such as JavaScript. Test a normal case and an unusual one.","Compare software engineering and computer science programs. Look at design courses, team projects and internships, and check accreditation if you want professional licensure."],
    roles:"Software developer, test automation specialist, embedded software developer",
    project:"Make a unit converter", minutes:25, goal:"Write a tiny program that converts metres to centimetres.", materials:"A plain text editor and a browser. On Windows, Notepad works.",resource:3,
    code:'<!doctype html>\n<label>Metres <input id="m" type="number"></label>\n<output id="cm"></output>\n<script>\n  const input = document.querySelector("#m");\n  input.oninput = () => {\n    document.querySelector("#cm").textContent =\n      input.value === "" ? "" : input.valueAsNumber * 100 + " cm";\n  };\n</script>',
    steps:["One metre equals 100 cm. Write down the expected results for 0, 1 and 2.5 metres.","Copy the example into a plain text file. Save as convert.html. In Notepad, select All files so the filename does not end in .txt.","Open the file in a browser. Type each test value and compare the output with your predictions. Clear the input too.","Change the multiplier to 1000 and the output label to mm. Save, refresh and test 2.5 again."],
    takeaway:"The input event runs your conversion each time the number changes. Did the empty input behave differently from zero? Explain why that matters."
  },
  {
    name:"Aerospace", icon:"plane", summary:"Aircraft, flight and spacecraft.",
    work:"Study how a vehicle moves through air or space. An aircraft team might compare wing shapes to reduce drag while still generating enough lift.",
    route:["Observe how the wings and balance of a paper glider affect flight.","Study motion, air resistance and graphs. Plot the distance travelled for several test flights.","Compare aerospace and mechanical engineering programs. Look for access to wind tunnels, design teams or flight simulation courses."],
    roles:"Aerodynamics analyst, flight test engineer, spacecraft systems engineer",
    project:"Test a paper glider", minutes:25, goal:"Compare two wing designs using repeated flights.", materials:"One sheet of paper, a tape measure and open floor space.",
    steps:["Fold the sheet in half lengthwise and unfold. Fold the top corners to the crease, then fold the sloping edges to the crease again.","Fold in half along the crease and fold down two equal wings. Mark a launch point facing a clear space.","Release gently from the same height three times. Record each distance to first landing and find the average.","Fold both wing tips up by 1 cm. Repeat the three flights at the same height and compare the averages."],
    takeaway:"A single long flight can be misleading. Did the wing tips change average distance or make landings more consistent?"
  },
  {
    name:"Chemical", icon:"flask", summary:"Materials, mixing and production.",
    work:"Design repeatable ways to turn raw ingredients into products. A food plant might need to mix a powder evenly while using less time and energy.",
    route:["Observe dissolving and mixing. Compare what changes when you adjust one condition.","Practise ratios and follow where material goes in a process. Study chemistry and energy transfer.","Look for chemical engineering programs that include process design, laboratory work and plant placements."],
    roles:"Process engineer, production engineer, process development specialist",
    project:"Compare mixing times", minutes:15, goal:"Measure how stirring changes the time it takes for sugar to dissolve.", materials:"Two clear cups, room-temperature water, sugar, a teaspoon and a timer.",
    steps:["Pour the same amount of water into each cup. Use the same water source and temperature.","Add a level teaspoon of sugar to one cup. Stir slowly, counting one turn per second. Time how long it takes until you see no crystals.","Repeat with the other cup, stirring at two turns per second. Keep the amount of sugar the same.","Repeat both tests with fresh water. Record the times and compare the two mixing rates."],
    takeaway:"Stirring moves fresh liquid past the crystals. How much time did faster stirring save? Would that time saving justify a faster mixer?"
  },
  {
    name:"Environmental", icon:"leaf", summary:"Clean water, energy and waste.",
    work:"Use measurements to protect air, water and land. A stormwater team might choose places for gardens that absorb rain before it reaches a street drain.",
    route:["Map how water moves through your neighbourhood after rain.","Study chemistry, flow rates and data analysis. Make a graph from measurements you take at home.","Look for environmental engineering programs or civil engineering programs with a water or environmental focus."],
    roles:"Water engineer, air quality specialist, waste management engineer",
    project:"Map rainwater runoff", minutes:30, goal:"Estimate how much rain a small roof could collect.", materials:"Paper, a pencil and a calculator. Use an imaginary roof so you can stay on the ground.",
    steps:["Draw a rectangular roof footprint 4 m long and 3 m wide. Multiply the dimensions to find the area.","Imagine 10 mm of rain. Every millimetre on one square metre is one litre. Multiply area by rainfall in millimetres.","Allow for losses by multiplying your result by 0.8. This is an example assumption for the model.","Compare your estimate with a 100 L barrel. Repeat for 20 mm of rain and calculate the overflow."],
    takeaway:"At 10 mm, the model gives 12 × 10 × 0.8 = 96 L. At 20 mm, 192 L would reach the empty barrel. What would you do with the extra 92 L?"
  },
  {
    name:"Biomedical", icon:"heart", summary:"Health technology and devices.",
    work:"Combine engineering with biology to solve problems for patients and clinicians. A design team might study how a mechanical finger bends and how a person could control that movement.",
    route:["Observe how joints move. Sketch how a string can bend a hinged paper model.","Study basic biology, mechanics and sensors. Practise turning feedback from a user into a design change.","Compare biomedical programs with mechanical or electrical programs that offer biomedical courses and supervised device projects."],
    roles:"Medical device designer, clinical engineer, rehabilitation engineer",
    project:"Model a moving finger", minutes:30, goal:"Use a string to bend a cardboard model at two joints.", materials:"A narrow strip of thin card, thread, tape and a pencil.",
    steps:["Mark the strip in three sections and fold it at the two marks so the sections can bend.","Make three small tape loops on one face of the strip, one in the middle of each section. Leave a tunnel for thread.","Run the thread through the loops and tape one end to the tip. Hold the bottom of the card and pull the loose end gently.","Move one loop closer to a fold and repeat. Sketch the positions at rest and when pulled."],
    takeaway:"The thread acts a little like a tendon pulling across joints. Which loop position gave the smoothest bend? This is a table model only."
  },
  {
    name:"Computer", icon:"chip", summary:"Processors, hardware and code.",
    work:"Design the hardware and low-level software that let computers read signals, store information and control devices.",
    route:["Practise algebra, physics and basic programming. Write a counter that adds one each time you press a button.","Build a circuit in the adder project. Save your test results and explain a design change in a short portfolio entry.","Compare accredited computer engineering programs. Check admission subjects, upgrading or transfer options, labs and co-op opportunities.","Explore roles in firmware development, digital hardware design or embedded systems testing. Read a job description and pick one skill to practise."],
    roles:"Firmware developer, digital design engineer, embedded systems engineer",
    project:"Build a binary adder", minutes:20, goal:"Combine two logic gates to add a pair of bits and check every possible input.", materials:"Just this browser. The circuit simulator is below.",
    steps:["A bit is either 0 or 1. Predict the total for 0 + 0, 0 + 1, 1 + 0 and 1 + 1. Write each result using two binary digits.","The right digit is the sum bit, worth 1. Choose a gate that outputs 1 when exactly one input is 1.","The left digit is the carry bit, worth 2. Choose a gate that outputs 1 only when both inputs are 1.","Run all four tests. If a row fails, compare the expected and actual digits and change one gate at a time. Record how you got all four to pass."],
    takeaway:"This circuit is a half adder. It adds two single bits with no incoming carry. Why does 1 + 1 give 10 in binary? What would you need to add a third input?"
  }
];

const resources = [
  ["Prealgebra 2e","Review fractions, units and simple equations with OpenStax.","https://openstax.org/details/books/prealgebra-2e","book"],
  ["Forces and motion","Change the force on a cart in a PhET simulation.","https://phet.colorado.edu/en/simulations/forces-and-motion-basics","cog"],
  ["Circuit construction kit","Build and test a virtual circuit with PhET.","https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc","bolt"],
  ["Your first website","Write a small web page with MDN’s beginner guide.","https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website","code"],
  ["Engineering careers","See what people in different fields work on with DiscoverE.","https://discovere.org/engineering-careers/","compass"],
  ["Accredited programs in Canada","Find undergraduate degrees by field with Engineers Canada.","https://engineerscanada.ca/accreditation/accredited-programs/program","cap"],
  ["Licensing in Canada","Review the steps toward a professional engineering licence.","https://engineerscanada.ca/become-an-engineer/overview-of-licensing-process","book"],
  ["Find your regulator","Check requirements in your province or territory.","https://engineerscanada.ca/regulatory-excellence/engineering-regulators","map"],
  ["Binary numbers","Read the opening examples in Harvard’s CS50 lecture notes.","https://cs50.harvard.edu/x/notes/0/","book"],
  ["Logic gates","Try the first digital logic project from Nand to Tetris.","https://www.nand2tetris.org/project01","chip"],
  ["Computer arithmetic","Extend your half adder into a full adder with Nand to Tetris.","https://www.nand2tetris.org/project02","chip"],
  ["Inside a micro:bit","Identify a board’s processor, buttons, sensors and display.","https://microbit.org/get-started/features/overview/","chip"],
  ["Program an LED display","Build a flashing heart with blocks in Microsoft MakeCode.","https://makecode.microbit.org/projects/flashing-heart","code"],
  ["Computer engineering at Waterloo","See an example of first-year courses and co-op options.","https://uwaterloo.ca/future-students/programs/computer-engineering","cap"],
  ["Sequential logic","Study clock constraints and register timing in Computation Structures.","https://computationstructures.org/lectures/sequential/sequential.html","chip"],
  ["Memory hierarchy","Work through cache mapping and access times in Computation Structures.","https://computationstructures.org/lectures/caches/caches.html","chip"]
];

const stages = [
  ["Think like an engineer","Requirements, constraints and bottlenecks"],
  ["Build your math skills","Data rates, units and sensor calibration"],
  ["Connect science to design","Mechanics, measurement and validation"],
  ["Choose a field and build","Try a project and document your work"],
  ["Plan your engineering career","Compare programs, work experience and licensing"]
];
const lessons = [
  {
    title:"Translate a brief into requirements",time:6,
    intro:"Design a camera that can record the exact moment a part leaves an assembly line. How fast must the camera be? Start from the motion of the part, then work backwards to the hardware.",
    idea:"A requirement states a measurable condition. A constraint limits your choices. Suppose the part moves at 2 metres per second and the client wants it to move at most 5 centimetres between frames. Your constraint is a fixed data link. A higher frame rate improves time resolution but creates more data.",
    example:"At 2 m/s, the part moves 200 cm every second. Divide the allowed distance by the speed. The longest interval between frames is 5 ÷ 200 = 0.025 seconds. The minimum frame rate is 1 ÷ 0.025 = 40 frames per second (fps). At 30 fps the part moves about 6.67 cm per frame and fails the requirement.",
    tryIt:"Repeat the calculation at 3 m/s. Make a table for 30, 45 and 60 fps. Which options hold motion between frames to 5 cm or less? Assume constant speed and evenly spaced frames. Motion blur during exposure is a separate constraint.",
    q:"If the conveyor speeds up to 3 m/s, what is the minimum frame rate for the same 5 cm limit?",answers:["40 fps","60 fps","75 fps"],correct:1,
    why:"3 m/s equals 300 cm/s. Divide 300 by 5 cm per frame to get 60 frames per second. A higher rate also works, but it uses more bandwidth.",problem:85
  },
  {
    title:"Model a system and find its bottleneck",time:7,
    intro:"A system is a set of components that interact. In a camera, a sensor produces frames, a processor transforms them, and a data link transfers them. Each stage has a finite capacity.",
    idea:"Throughput is the number of results per second. Latency is the time one result spends travelling through the system. In a pipeline, different stages can work on different frames at the same time. The slowest stage limits sustained throughput.",
    example:"A sensor needs 10 ms per frame, the processor needs 25 ms and transfer takes 20 ms. The first frame takes 55 ms in total if there are no other delays. Once the pipeline is full, its maximum rate is one frame every 25 ms, or 40 fps. Reducing transfer to 10 ms lowers latency but leaves throughput at 40 fps.",
    tryIt:"Draw a timeline of the first three frames. Give each stage its own row. Now reduce processor time to 15 ms. Which stage controls throughput? Check the difference between first-frame latency and the gap between completed frames.",
    q:"With stage times of 10, 15 and 20 ms, what sustained rate is possible with ideal overlap?",answers:["22.22 fps","66.67 fps","50 fps"],correct:2,
    why:"The slowest stage takes 20 ms, so throughput is 1,000 ÷ 20 = 50 fps. Adding all three times gives the latency of a single frame.",problem:31
  },
  {
    title:"Dimensional analysis and data rates",time:6,
    intro:"Units are a way to check your reasoning. Before calculating a number, write the quantity you want and its units. Arrange the given measurements so all unwanted units cancel.",
    idea:"A pixel is one sample in an image. A frame contains width × height pixels. If each pixel needs 12 bits, multiplying pixels per frame by bits per pixel gives bits per frame. Multiply again by frames per second to obtain bits per second.",
    example:"A 640 × 480 camera at 30 fps and 12 bits per pixel generates 307,200 × 30 × 12 = 110,592,000 bit/s. Divide by 8 to get 13,824,000 bytes/s. In decimal units, the same stream is 110.592 Mbit/s or 13.824 MB/s. We assume tightly packed samples with no headers.",
    tryIt:"Estimate how much storage the same stream uses over 60 seconds. Use 1 MB = 1,000,000 bytes. You should get 829.44 MB. Explain why multiplying by 8 instead of dividing would be incorrect.",
    q:"How much raw storage do 10 seconds of this stream require?",answers:["138.24 MB","1,105.92 MB","13.824 MB"],correct:0,
    why:"13.824 megabytes per second multiplied by 10 seconds is 138.24 megabytes. Capital B means bytes, and lowercase b means bits.",problem:71,resource:0
  },
  {
    title:"Linear models and calibration",time:7,
    intro:"A sensor converts a physical quantity into a reading. Calibration connects that reading to known reference values. A straight line is a useful first model over a limited range.",
    idea:"Write y = mx + b. Here x is a sensor reading, y is temperature, m is the change in temperature per unit of reading, and b is the offset. Two known points define a line. A third independent point helps you check whether the line is adequate.",
    example:"A sensor reads 200 counts at 10 °C and 800 counts at 40 °C. The slope is (40 − 10) ÷ (800 − 200) = 0.05 °C per count. Substitute the first point to get b = 10 − 0.05 × 200 = 0 °C. A reading of 500 counts predicts 25 °C.",
    tryIt:"A reference thermometer reports 26 °C at 500 counts. Define the residual as measured minus predicted. Compute the residual, then decide whether a ±0.5 °C error limit is satisfied. One check is not enough to establish accuracy across the full range.",
    q:"A second sensor follows y = 0.05x − 2. Which reading corresponds to 28 °C?",answers:["520 counts","600 counts","560 counts"],correct:1,
    why:"Add 2 to both sides, then divide 30 by 0.05. A reading of 600 gives 0.05 × 600 − 2 = 28 °C.",problem:70,resource:0
  },
  {
    title:"Free-body diagrams and torque",time:7,
    intro:"A free-body diagram isolates one object and shows the external forces on it. For an object at rest, the net force and net turning effect must both be zero.",
    idea:"Torque is the turning effect of a force around a pivot. Its magnitude is force multiplied by the perpendicular distance from the pivot to the line of action. In a two-dimensional sketch, assign clockwise and counterclockwise torques opposite signs.",
    example:"A horizontal arm supports a 20 N load 0.30 m from a pivot. The load creates 6 N·m of clockwise torque. An upward force applied 0.10 m from the pivot on the same side must be 6 ÷ 0.10 = 60 N for balance. The pivot must exert 40 N downwards to balance the vertical forces. We have ignored the arm’s weight.",
    tryIt:"Sketch the same arm with a 10 N weight acting 0.15 m from the pivot. Include the load and the arm’s weight in your sum of moments. Check the pivot reaction separately.",
    q:"What upward force at 0.10 m balances both loads?",answers:["30 N","60 N","75 N"],correct:2,
    why:"The loads produce 20 × 0.30 + 10 × 0.15 = 7.5 N·m. Divide by 0.10 m to find 75 N.",problem:10,project:0,resource:1
  },
  {
    title:"Test a design against a specification",time:6,
    intro:"A prototype can pass an average-performance test and still fail in operation. Write a pass condition before collecting measurements. Decide whether you care about average performance, worst observed performance or both.",
    idea:"Repeat the same test under controlled conditions. Record each result and the units. The mean describes the centre of a set of observations. The range describes the distance between the highest and lowest values. Neither guarantees the next observation will be within the same bounds.",
    example:"A processor must finish every frame within 25 ms. Five measured times are 21, 20, 24, 28 and 22 ms. The mean is 115 ÷ 5 = 23 ms. The range is 28 − 20 = 8 ms. The 28 ms frame misses the deadline, so this design fails the test.",
    tryIt:"A revised version takes 23, 23, 24, 24 and 24 ms on the same inputs. Calculate its mean, worst case and margin to the deadline. Choose the better design under the stated requirement, then propose a workload that might expose another failure.",
    q:"What is the revised design’s smallest observed time margin?",answers:["1 ms","1.4 ms","2 ms"],correct:0,
    why:"The slowest observed run takes 24 ms. Subtracting it from the 25 ms deadline leaves 1 ms. The mean alone would overstate the available margin.",problem:81,project:1
  },
  {
    title:"Find a problem you enjoy", time:4,
    intro:"Many fields work together on one object. Consider a factory robot. What part of it would you like to figure out?",
    idea:"Mechanical engineers design the arm and jaws. Electrical engineers work on the motor and sensors. Computer engineers connect sensors to a processor and write code that reads them. Software developers write the instructions that coordinate movements. Each group needs to understand what the other groups need.",
    example:"If a robot drops a box, one person might inspect the grip shape, another the sensor reading and another the timing of the code. All three are investigating the same problem from different angles.",
    tryIt:"Use the field finder. Save two fields that sound interesting and compare their projects. Pick one project for this week. You can change your mind after trying it.",
    q:"Which task most directly explores software?",answers:["Choose a material for the jaws.","Write a rule for when the jaws close.","Measure how far the arm reaches."],correct:1,
    why:"A rule that changes a machine’s behaviour can be expressed as an instruction in software.",quiz:true
  },
  {
    title:"Create your first portfolio entry", time:6,
    intro:"A portfolio is a collection of work that shows what you can do. A small experiment can make a good first entry if you explain your decisions.",
    idea:"Choose a starter project. Save a sketch, a photo or a screenshot of the first attempt. Write down a prediction before testing. Include the measurements, what went wrong, what you changed and what you would try next.",
    example:"“My flat bridge held 2 coins. With the same paper size and 15 cm gap, a folded bridge held 7 coins. I want to try three fold depths to see if a deeper fold always helps.” This example shows the setup, evidence and next question.",
    tryIt:"Complete one project and write a short note in its results box. Copy your notes into a personal folder or a README on GitHub. Leave out personal details if you publish it.",
    q:"Which detail makes your report easiest to reproduce?",answers:["The final result and your conclusion","The best result and a photo","A labelled setup, controls and all trials"],correct:2,
    why:"Clear measurements help others repeat the test and compare their results.",chooser:true
  },
  {
    title:"Choose an education route", time:6,
    intro:"Start by looking at admissions pages for two programs you might enjoy. Write down the required subjects, application dates, cost and opportunities for paid work experience.",
    idea:"If you’re in school, plan your math, physics and chemistry courses around the actual prerequisites. If you’re returning to study, ask admissions about upgrading courses, mature entry and transfer credit. Keep practising algebra before moving to trigonometry and calculus.",
    example:"In Canada, a common route toward professional engineering is a bachelor’s degree in an accredited engineering program. Engineering technology diplomas can lead to hands-on technical roles. If you plan to transfer from a diploma to a degree, get the credit agreement in writing before enrolling.",
    tryIt:"Compare the course lists and check accreditation for the specific program and campus. If you already hold a degree from another country, ask the regulator how it assesses equivalent qualifications. Outside Canada, start with your local accrediting body.",
    q:"What is the most useful thing to verify before picking a program?",answers:["Its exact entry requirements and accreditation","Whether a related program at the school is accredited","How many first-year courses it shares with other majors"],correct:0,
    why:"Different programs at the same institution can have different prerequisites and accreditation status.",resource:5
  },
  {
    title:"Move from study to practice", time:6,
    intro:"Try a student design team, internship or co-op placement. Ask a mentor to review one piece of work and keep a record of your decisions, feedback and responsibilities.",
    idea:"For professional engineering in Canada, apply through the regulator where you plan to practise. Expect an academic assessment, an experience requirement, an exam on professional practice and ethics, and checks for character and language ability. The regulator sets the details.",
    example:"A graduate might join a design team under supervision, document how they tested a design and ask a supervisor to review the evidence. Ask the regulator what experience counts and who can verify it before you start a placement.",
    tryIt:"Write your next three actions with dates. For example, finish a project this week, compare two programs this month and ask an adviser about admissions. Use your local regulator’s guidance for licensing decisions. This roadmap is an introduction and does not confer a qualification.",
    q:"Who sets the specific engineering licensing requirements in Canada?",answers:["The accreditation board","The provincial or territorial regulator","The degree-granting university"],correct:1,
    why:"Licensing is handled by the regulator for the province or territory. Check its current requirements before making a plan.",resource:7,extra:6
  }
];

const quiz = [
  ["What would you most like to build?", [
    ["A machine that moves",0,4],["A smarter electronic device",2,3],["A more sustainable city",1,6],["A product that improves people’s health",5,7],["A tiny computer for a smart watch",8,2]]],
  ["Which problem sounds interesting?", [
    ["Will this structure hold its shape?",1,0],["How can we guide a vehicle?",4,3],["How can a process use less energy?",5,6],["Can a sensor respond to movement?",7,2],["How does a processor run code?",8,3]]],
  ["Which activity would you try first?", [
    ["Test a motor and its gears",0,2],["Sketch something people can use",1,7],["Model a process on a computer",3,5],["Measure the effects of wind",4,6],["Program a chip to read a button",8,3]]],
  ["Pick a setting for your next project.", [
    ["A workshop with tools and prototypes",0,7],["An outdoor site with maps and samples",6,1],["A lab with devices and measurements",2,5],["A computer running flight simulations",4,3],["A bench with chips and test boards",8,2]]]
];
