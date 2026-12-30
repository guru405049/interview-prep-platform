const cards=[
 {topic:"DSA",q:"What is the time complexity of binary search?",
  a:"O(log n) - the search space halves every step. Array must be sorted."},
 {topic:"DSA",q:"Array vs Linked List - one difference?",
  a:"Array gives O(1) index access; linked list gives O(1) insert at head but O(n) search."},
 {topic:"DSA",q:"What is a hash map used for?",
  a:"Fast key-value lookup, average O(1) insert and search."},
 {topic:"OOP",q:"What are the 4 pillars of OOP?",
  a:"Encapsulation, Abstraction, Inheritance, Polymorphism."},
 {topic:"OOP",q:"Overloading vs overriding?",
  a:"Overloading: same name, different parameters (compile time). Overriding: child class redefines parent method (runtime)."},
 {topic:"SQL",q:"WHERE vs HAVING?",
  a:"WHERE filters rows before grouping; HAVING filters groups after GROUP BY."},
 {topic:"SQL",q:"What does JOIN do?",
  a:"Combines rows from two tables using a related column, e.g. orders.customer_id = customers.id."},
 {topic:"SQL",q:"What is a primary key?",
  a:"A column (or set) that uniquely identifies each row; it cannot be NULL."}];
let current=null, known=0, seen=0;
function nextCard(){
 const t=document.getElementById('topic').value;
 const pool=cards.filter(c=>!t||c.topic===t);
 current=pool[Math.floor(Math.random()*pool.length)];
 document.getElementById('qTopic').textContent=current.topic;
 document.getElementById('question').textContent=current.q;
 const a=document.getElementById('answer');a.textContent=current.a;a.hidden=true;}
function toggleAnswer(){const a=document.getElementById('answer');a.hidden=!a.hidden;}
function mark(ok){if(!current)return;seen++;if(ok)known++;
 document.getElementById('score').textContent=`Known ${known} / ${seen}`;nextCard();}
nextCard();
