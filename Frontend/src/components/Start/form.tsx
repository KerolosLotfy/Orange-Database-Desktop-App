import { useState, type FormEvent } from "react";
import { Func } from "@/Functions";
import { NavLink, redirect, useLocation, useParams } from "react-router-dom";
import { Database } from "@/Data";





export default function FormSection () {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("")
  const [error, setError] = useState("");
  const trimmedEmail = email.trim();
  const [randomCode, setRandomCode] = useState("")
  const [password,setPassword] = useState("")
  const pathname = useLocation().pathname
  

  const isVaildEmail = (trimmedEmail : string) : boolean => {
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || !trimmedEmail.includes('orange.com')) {
      setError("Enter a valid work email address (@orange.com).");
      return false;
    }
    return true
  }

  // Send Code to Email to Verify 
  const SendCode = (email : string) => {
    
    if ( !isVaildEmail(trimmedEmail)) {
      return;
    }
    console.log(email)
    console.log(randomCode)
    if (randomCode) {
      return
    }
  
    setRandomCode(Func.generateRandomCode(8))

    // send random code to this email
    console.log(randomCode) // there a issue  the random code not updated
}

const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
    
    if ( !isVaildEmail(trimmedEmail)) {
      return;
    }

    if (!code) {
      setError("Please Enter code that sent in your email .");
      return;
    }

    if (code !== randomCode) {
      setError("The Code incorrect!")
      console.log(`Code: ${code}`,`RandomCode: ${randomCode}`)
      return;
    }

    


    setError("");
  };

const handleLogin= (email:string,password:string) => {
      
      if ( !isVaildEmail(trimmedEmail)) {
        return;
      }

      if (!password) {
        setError("Please Enter Your Password!")
        return
      }
      
      setError("");

      checkUser(email,password)

    };


const checkUser =(email:string,password:string)=> {
  // Fetch data
  let user = Database.users.find((user)=> user.email == email.toLocaleLowerCase().trim() && user.password == password  )
  console.log(user)

  if(!user) {
    setError("Email or Password incorrect please try again")
    return
  }

  redirect('/')
  

}
 
  
  return (
    <div className="p-6">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
           {pathname=='/login'&& 'Sign in'}
           {pathname=='/signup'&& 'Sign Up'}
          </p>

          {pathname=='/login'&& 
          (<h1 className="text-[28px] font-semibold tracking-[-0.035em] text-slate-950">
            Welcome back
          </h1>)
          }
          
          {pathname=='/login' && 
          (<p className="mt-2 text-sm text-slate-500">
            Use your work email to access the Orange database.
          </p>)
          }


          {pathname=='/login' && 
          (<form className="mt-7 space-y-5"
             onSubmit={(e)=> {
            e.preventDefault()
            handleLogin(email,password)
          }}>
            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                Email / Username
              </span>
              <div className="flex items-center gap-6  ">
                <input
                  autoComplete="email"
                  className="search-field "
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError("");
                  }}
                  onBlur={(event) => {
                    isVaildEmail(event.target.value)
                  }}
                  placeholder="name@orange.com"
                  type="email"
                  value={email}
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                password
              </span>

              <input
                autoComplete="current-password"
                className="search-field "
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                placeholder="password"
                type="text"
                value={password}
              />

            </label>


            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              className="w-full rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
              type="submit">
              Login
            </button>
          </form>)
          }


          {pathname=="/signup" &&
          (<form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                Email
              </span>
              <div className="flex items-center gap-6  ">
                <input
                  autoComplete="email"
                  className="search-field "
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="name@orange.com"
                  type="email"
                  value={email}
                />

                {randomCode ? 
                (<button className=
                " min-w-fit  rounded-lg bg-transparent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-transparent border-2 border-green-600" type="button" 
                disabled>
                  Sent
                </button>) 
                : 
                (<button className=
                " min-w-fit  rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-transparent border-2 border-green-600" type="button" 
                onClick={() => SendCode(email)}>
                  Send Code
                </button>)
                }
                

              </div>

              {randomCode &&
              (<button className="mt-2 underline font-bold text-green-600 cursor-pointer text-[12px]"
              onClick={()=> (setRandomCode(""), SendCode(email))}
              >Send Code Again</button>)
              }
              { /* Delete the below Section */}
              <p>{randomCode}</p> 
            </label>

            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                code
              </span>

              <input
                autoComplete="one-time-code"
                className="search-field "
                onChange={(event) => {
                  setCode(event.target.value);
                  if (error) setError("");
                }}
                placeholder="paste code here"
                type="text"
                value={code}
              />

              {/* <VerificationInput 
                length={8}
                placeholder="paste code here"      
              /> */}

            </label>

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              className="w-full rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
              type="submit"
            >
              Continue
            </button>
          </form>
          )
          }
          
      </div>
  )
}



