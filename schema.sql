-- این کوئری‌ها رو توی Supabase Dashboard → SQL Editor کپی و اجرا کن

-- ۱. ساخت جدول محصولات
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric not null,
  image_url text,
  description text,
  created_at timestamp with time zone default now()
);

-- ۲. فعال‌سازی امنیت سطح ردیف (RLS)
alter table products enable row level security;

-- ۳. همه (حتی بدون لاگین) بتونن محصولات رو ببینن
create policy "Public read access"
on products for select
using (true);

-- ۴. فقط کاربر لاگین‌شده (ادمین) بتونه اضافه/ویرایش/حذف کنه
create policy "Authenticated insert"
on products for insert
with check (auth.role() = 'authenticated');

create policy "Authenticated update"
on products for update
using (auth.role() = 'authenticated');

create policy "Authenticated delete"
on products for delete
using (auth.role() = 'authenticated');

-- ۵. (اختیاری) چند محصول نمونه برای تست
insert into products (name, category, price, image_url, description) values
('مانتو ابریشم گلدار', 'زنانه', 2850000, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80', 'مانتوی ابریشمی با طرح گل‌های سنتی ایرانی'),
('کت پشمی طلایی‌دوز', 'مردانه', 4200000, 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=500&q=80', 'کت پشمی با دوخت طلایی روی یقه و آستین'),
('شال ترمه دست‌بافت', 'اکسسوری', 1450000, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80', 'شال ترمه اصیل، بافت دست استادکاران یزد');
