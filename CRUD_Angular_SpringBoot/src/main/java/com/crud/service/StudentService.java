package com.crud.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.crud.entity.Student;
import com.crud.repository.StudentRepository;

import jakarta.transaction.Transactional;

@Service
public class StudentService {

	
	@Autowired
	StudentRepository studentRepository;
	
    @Transactional
	public String saveStudent(Student std)
	{
		System.out.println(std);
		Student st=new Student();
		st.setName(std.getName());
		st.setAge(std.getAge());
		st.setDept(std.getDept());
		System.out.println(st);
		studentRepository.save(st);
		return null;
	}
    
	public List<Student> getAllStudent()
	{
		return studentRepository.findAll();
	}
}
