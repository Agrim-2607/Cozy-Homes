<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Us Section</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    colors: {
                        brandBg: '#F3EDE4',
                        brandText: '#362619',
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-brandBg text-brandText font-sans min-h-screen flex flex-col justify-between selection:bg-amber-200">

    <main class="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full my-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div class="lg:col-span-5 w-full">
                <div class="overflow-hidden shadow-sm aspect-[4/3] sm:aspect-square lg:aspect-[4/5] w-full">
                    <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" 
                         alt="Modern luxurious bedroom interior" 
                         class="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
            </div>

            <div class="lg:col-span-7 flex flex-col justify-between h-full pt-2">
                <div>
                    <span class="text-xs sm:text-sm font-semibold tracking-widest uppercase opacity-70 block mb-4">
                        About Us
                    </span>
                    
                    <h1 class="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight uppercase leading-[1.1] max-w-xl mb-8 lg:mb-0">
                        We're Committed To Turning Your Vision Into Reality
                    </h1>
                </div>

                <div class="mt-4 lg:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                    <div class="md:col-span-7">
                        <p class="text-base sm:text-lg leading-relaxed font-light opacity-80">
                            We create spaces that are not only visually stunning but also functional and uniquely yours. Whether it's a private residence or a commercial space, our interior design services are tailored to bring your vision to life with style and precision.
                        </p>
                    </div>
                    
                    <div class="md:col-span-5 flex flex-col items-start md:items-end justify-end pt-4">
                        <div class="text-left md:text-right">
                            <svg class="w-32 h-auto opacity-80 mb-2 fill-current text-brandText inline-block" viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10,25 Q20,5 35,20 T60,15 T85,25 T95,10" fill="none" stroke="currentColor" stroke-width="0" stroke-linecap="round"/>
                                <path d="M30,30 Q50,35 70,25" fill="none" stroke="currentColor" stroke-width="0" stroke-linecap="round"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <div class="border-t border-stone-300/60 mt-16 md:mt-24 pt-12">
            <div class="flex flex-wrap justify-between gap-y-8 gap-x-4">
                
                <div class="w-[45%] sm:w-auto min-w-[140px]">
                    <span class="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight block mb-2">65250+</span>
                    <span class="text-xs sm:text-sm font-light uppercase opacity-70 tracking-wide">Design Hours Completed</span>
                </div>

                <div class="w-[45%] sm:w-auto min-w-[140px]">
                    <span class="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight block mb-2">23160+</span>
                    <span class="text-xs sm:text-sm font-light uppercase opacity-70 tracking-wide">Satisfied Clients</span>
                </div>

                <div class="w-[45%] sm:w-auto min-w-[140px]">
                    <span class="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight block mb-2">150+</span>
                    <span class="text-xs sm:text-sm font-light uppercase opacity-70 tracking-wide">Awards Winning</span>
                </div>

                <div class="w-[45%] sm:w-auto min-w-[140px]">
                    <span class="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight block mb-2">20+</span>
                    <span class="text-xs sm:text-sm font-light uppercase opacity-70 tracking-wide">Years of Design Experience</span>
                </div>

            </div>
        </div>
    </main>

</body>
</html>