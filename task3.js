class Universitet {
    constructor(name) {
      this.name = name;
      this.departments = [];
    }
    addDepartment(department) {
      if (!this.departments.includes(department)) {
        this.departments.push(department);
      }
    }
  
    removeDepartment(department) {
      this.departments = this.departments.filter(dep => dep !== department);
    }
  
    listDepartments() {
      return this.departments;
    }
  }
let uni = new Universitet("Toshkent Davlat Universiteti");

uni.addDepartment("Matematika");
uni.addDepartment("Fizika");
uni.addDepartment("Informatika");
uni.addDepartment("Biologiya");
uni.addDepartment("Kimyo");

uni.removeDepartment("Fizika");
uni.removeDepartment("Biologiya");

console.log("Qolgan bo'limlar:", uni.listDepartments());
