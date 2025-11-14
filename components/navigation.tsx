// export { Navigation } from "./NavigationContainer";

// export function Navigation() {
//   const router = useRouter();
//   const supabase = createClient();
//   const [user, setUser] = useState<SupabaseUser | null>(null);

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

//   return (
//     <nav className="border-b border-border-gray bg-white sticky top-0 z-10">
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

//             <div className="hidden md:flex items-center space-x-6">
//               <Link
//                 href="/samples"
//                 className="flex items-center space-x-2 text-sm font-medium text-text-gray hover:text-foreground transition-colors"
//               >
//                 <FileText className="w-4 h-4" />
//                 <span>Samples</span>
//               </Link>
//               <Link
//                 href="/profiles"
//                 className="flex items-center space-x-2 text-sm font-medium text-text-gray hover:text-foreground transition-colors"
//               >
//                 <User className="w-4 h-4" />
//                 <span>Profiles</span>
//               </Link>
//               <Link
//                 href="/generate"
//                 className="flex items-center space-x-2 text-sm font-medium text-text-gray hover:text-foreground transition-colors"
//               >
//                 <Wand2 className="w-4 h-4" />
//                 <span>Generate</span>
//               </Link>
//             </div>
//           </div>

//           {user ? (
//             <div className="flex items-center gap-4">
//               {userAvatar ? (
//                 <div className="w-5 h-5">
//                   <Image
//                   src={userAvatar}
//                   alt="User Avatar"
//                   className="w-8 h-8 rounded-full object-cover"
//                   width={25}
//                   height={25}
//                 />
//                 </div>
//               ) : (
//                 <span className="text-sm text-text-gray hidden sm:inline">
//                   {user.email}
//                 </span>
//               )}
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 className="cursor-pointer hover:bg-gray-300 transition-colors duration-150"
//                 onClick={handleSignOut}
//               >
//                 Sign out
//               </Button>
//             </div>
//           ) : (
//             <div className="flex items-center gap-2">
//               <Button variant="ghost" size="sm" asChild>
//                 <Link href="/auth/login">Log In</Link>
//               </Button>
//               <Button
//                 size="sm"
//                 className="bg-primary-blue hover:bg-primary-blue/90"
//                 asChild
//               >
//                 <Link href="/auth/signup">Get started</Link>
//               </Button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
