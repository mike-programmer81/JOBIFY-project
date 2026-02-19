export class User {
  id: number = 0;
  name: string = '';
  email: string = '';
  skills: Skill[] = []; // مقدار اولیه آرایه خالی
  experience: number = 0; // مقدار اولیه صفر
  preferredJobTypes: string[] = []; // مقدار اولیه آرایه خالی
}

export class Skill {
  name: string = ''; // مقدار اولیه رشته خالی
  level: 'مبتدی' | 'متوسط' | 'حرفه‌ای' = 'مبتدی'; // مقدار پیش‌فرض
}