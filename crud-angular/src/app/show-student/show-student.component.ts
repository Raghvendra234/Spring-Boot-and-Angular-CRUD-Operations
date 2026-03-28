import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-show-student',
  templateUrl: './show-student.component.html',
  styleUrls: ['./show-student.component.css']
})
export class ShowStudentComponent implements OnInit {

  students: any[] = [];

  

  constructor(private httpClient : HttpClient) { }

  ngOnInit(): void {
     this.getAllData();
     this.saveDataLocalStorage();
  }

  getAllData()
  {
    const baseURL="http://localhost:8080/data";
    this.httpClient.get(baseURL).subscribe((response:any) =>{
      this.students = response;
    }, error =>{
    }) 
   }

   //Save the data local storage
   saveDataLocalStorage()
   {
     let data={id: 2, name: 'Amar'};

     localStorage.setItem("dataLocal",JSON.stringify(data));
   }

}
