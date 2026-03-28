import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent implements OnInit {


   student =new FormGroup({
      id: new FormControl(),
      name: new FormControl(),
      age: new FormControl(),
      dept: new FormControl()
  });

  constructor(private httpClient : HttpClient) //use httpClient to call the API in constructor
  { }

  ngOnInit(): void {
  }

  handleSubmit()
  {
    console.log("Calling the api");
    const url="http://localhost:8080/addStudent";
    this.httpClient.post(url,this.student.value).subscribe((response) =>{
      console.log("Printing Save Student details"+ response);
    }, error=>{
       //console.log("Error is coming while saving the API");
    })
    console.log(this.student.value);
  }
}
