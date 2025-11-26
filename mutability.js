const person = {
  name: 'Rick',
  age: 77,
  country: 'US',
}
samePerson=person
clone1={...person} 
clone2={...person}
person.age++
person.age='FR'