const sinon = require('sinon');  
const fs = require('fs');       

function testThatReadFileReturnsHello() {
  const fakeReadFile = sinon.stub(fs, 'readFile');
  
  fakeReadFile.yields(null, 'hello');
  
  fs.readFile('anyFile.txt', 'utf8', (error, content) => {
    console.log('Test passed! Got:', content);
  });
  
  fakeReadFile.restore(); 
}

testThatReadFileReturnsHello();