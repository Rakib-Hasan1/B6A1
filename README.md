🔹 1. Interface vs Type

TypeScript-এ interface আর type দেখতে একই রকম মনে হলেও দুটো জিনিস পুরোপুরি এক না।

Interface

* মূলত object এর structure define করতে ব্যবহার হয়।

* এক নামের interface একাধিকবার declare করলে TypeScript নিজে থেকেই merge করে ফেলে।

* বড় প্রজেক্টে extend করা খুবই easy।

Type

* বেশি flexible—object ছাড়াও union, intersection, primitive সবকিছু type দিয়ে define করা যায়।

* কিন্তু type merge হয় না, একবার declare করলে সেটা final।

সহজভাবে––

* Interface → object shape define করার জন্য perfect।

* Type → more flexible; বিভিন্ন ধরনের type define করতে পারেন।


🔹 2. any vs unknown vs never

TypeScript-এ এই তিনটা টাইপ বুঝলে অনেক confusion clear হয়ে যায়।

any

* মানে TypeScript-কে basically বলা, “চুপ থাকো, আমি জানি আমি কি করছি।”

* যেকোনো ভ্যালু রাখা যায়, যেকোনো কাজ করা যায়।

* ভুল হলেও warning দেয় না → তাই risky।

unknown

* দেখতে any এর মতো, কিন্তু অনেক safe।

* unknown ভ্যালু ব্যবহার করতে চাইলে আগে type check করতে হয়।

* বলতে পারেন, safe version of any।

never

* এমন টাইপ যেখানে কোনো ভ্যালু থাকে না।

* যেমন কোনো function কখনো return না করলে, অথবা সবসময় error throw করলে—সেখানে never হয়।

* একটু advanced হলেও ব্যবহার কম লাগে।