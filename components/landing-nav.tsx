// export { LandingNavContainer as LandingNav } from "./LandingNavContainer";

// "use client";

// import { LandingNavContainer } from "./LandingNavContainer";

// export { LandingNavContainer as LandingNav } from "./LandingNavContainer";
//   const [isOpen, setIsOpen] = useState(false);
//   const [user, setUser] = useState<SupabaseUser | null>(null);
//   const router = useRouter();
//   const supabase = createClient();

//   useEffect(() => {
//     const getUser = async () => {
//       const {
//         data: { user },
//       } = await supabase.auth.getUser();
//       setUser(user);
//     };

//     getUser();

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUser(session?.user ?? null);
//     });

//     return () => subscription.unsubscribe();
//   }, [supabase.auth]);

//   const userMetadata = user?.user_metadata;
//   const userAvatar = userMetadata?.avatar_url;

//   const handleSignOut = async () => {
//     await supabase.auth.signOut();
//     router.push("/");
//   };

//   const navItems = [
//     // { label: "Features", href: "#features" },
//     // { label: "Use Cases", href: "#use-cases" },
//     { label: "Pricing", href: "/pricing" },
//     // { label: "Resources", href: "#resources" },
//   ];

//   return (
//     <nav className="border-b border-border-gray bg-white sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <div className="flex items-center space-x-8">
//             <Link href="/" className="flex items-center space-x-2">
//               <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
//                 <span className="text-white font-bold text-lg">R</span>
//               </div>
//               <span className="text-xl font-bold text-foreground">
//                 RepurposeAI
//               </span>
//             </Link>

//             <div className="hidden md:flex items-center space-x-8">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   className="text-sm font-medium text-text-gray hover:text-foreground transition-colors"
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <div className="hidden md:flex items-center space-x-4">
//             {user ? (
//               <>
//                 <span className="text-sm text-text-gray hidden lg:inline">
//                   {user.email}
//                 </span>
//                 <Button variant="ghost" size="sm" onClick={handleSignOut}>
//                   Sign out
//                 </Button>
//               </>
//             ) : (
//               <>
//                 <Button variant="ghost" size="sm" asChild>
//                   <Link href="/auth/login">Log In</Link>
//                 </Button>
//                 <Button
//                   size="sm"
//                   className="bg-primary-blue hover:bg-primary-blue/90"
//                   asChild
//                 >
//                   <Link href="/auth/signup">Get started</Link>
//                 </Button>
//               </>
//             )}
//           </div>

//           <Sheet open={isOpen} onOpenChange={setIsOpen}>
//             <SheetTrigger asChild className="md:hidden">
//               <Button variant="ghost" size="icon">
//                 <Menu className="h-5 w-5" />
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right" className="w-[300px]">
//               <div className="flex flex-col space-y-4 mt-8">
//                 {navItems.map((item) => (
//                   <Link
//                     key={item.label}
//                     href={item.href}
//                     className="text-base font-medium text-text-gray hover:text-foreground transition-colors"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {item.label}
//                   </Link>
//                 ))}
//                 <div className="pt-4 space-y-2">
//                   {user ? (
//                     <>
//                       {userAvatar ? (
//                         <div className="w-5 h-5">
//                           <Image
//                             src={userAvatar}
//                             alt="User Avatar"
//                             className="w-8 h-8 rounded-full object-cover"
//                             width={25}
//                             height={25}
//                           />
//                         </div>
//                       ) : (
//                         <span className="text-sm text-text-gray hidden sm:inline">
//                           {user.email}
//                         </span>
//                       )}
//                       <Button
//                         variant="outline"
//                         className="w-full cursor-pointer"
//                         onClick={handleSignOut}
//                       >
//                         Sign out
//                       </Button>
//                     </>
//                   ) : (
//                     <>
//                       <Button variant="outline" className="w-full" asChild>
//                         <Link href="/auth/login">Log In</Link>
//                       </Button>
//                       <Button
//                         className="w-full bg-primary-blue hover:bg-primary-blue/90"
//                         asChild
//                       >
//                         <Link href="/auth/signup">Get started</Link>
//                       </Button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>
//     </nav>
//   );
// }
