package com.crud.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.crud.entity.Student;
import com.crud.service.StudentService;

@RestController
@CrossOrigin
public class StudentController {

	@Autowired
	StudentService studentService;
	
	@PostMapping("/addStudent")
	public String addStudent(@RequestBody Student std)
	{
		System.out.println("Calling to save the API...");
		studentService.saveStudent(std);
		return null;
		
	}
	
	@GetMapping("/data")
	public List<Student> getAllStudent()
	{
		return studentService.getAllStudent();
	}
	
}
