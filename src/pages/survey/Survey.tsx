import { useEffect, useRef, useState } from "react";
import { Layout } from "../../components/layout";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment"
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material"
import { useGetSingleSurveyQuery, useGetUserQuery, useGetUserSurveyQuery, useSaveSurveyMutation, useUpdateSurveyMutation } from "../../services/surveyApi";
import moment from "moment";
import { useAuth } from "../../hooks/useAuth";
import PopupModal from "../../components/PopupModal";

const casinosOptions = [
  {
    text: "FanDuel",
    value: "FanDuel",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "Bet 365",
    value: "Bet 365",
    siteType: ["betlab.ca"]
  },
  {
    text: "BetMgm",
    value: "BetMgm",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "Betway",
    value: "Betway",
    siteType: ["betlab.ca","betdatapro.com"]      
  },
  {
    text: "Draft Kings",
    value: "Draft Kings",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "TheScore",
    value: "TheScore",
    siteType: ["betlab.ca"]
  },
  {
    text: "PointsBet",
    value: "PointsBet",
    siteType: ["betlab.ca","betdatapro.com"],
  },
  {
    text: "Betano",
    value: "Betano",
    siteType: ["betlab.ca"]
  },
  {
    text: "NorthStar Bets",
    value: "NorthStar Bets",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "BetRivers",
    value: "BetRivers",
    siteType: ["betlab.ca","betdatapro.com"],
  },
  {
    text: "Caesars",
    value: "Caesars",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "Sports Interaction",
    value: "Sports Interaction",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "Bally Bet",
    value: "Bally Bet",
    siteType: ["betlab.ca"]
  },
  {
    text: "TonyBet",
    value: "TonyBet",
    siteType: ["betlab.ca"]
  },
  {
    text: "ProLine+ or OLG",
    value: "ProLine+ or OLG",
    siteType: ["betlab.ca"]
  },
  {
    text: "ESPN Bet",
    value: "ESPN Bet",
    siteType: ["betdatapro.com"]
  },
  {
    text: "PokerStars",
    value: "PokerStars",
    siteType: ["betdatapro.com"]
  },
  {
    text: "888",
    value: "888",
    siteType: ["betlab.ca"]
  },
  {
    text: "PowerPlay",
    value: "powerPlay",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "Highflyer",
    value: "highflyer",
    siteType: ["betlab.ca"]
  },
  {
    text: "LeoVegas",
    value: "leoVegas",
    siteType: ["betlab.ca"]
  },
  {
  text: "Pinnacle",
  value: "pinnacle",
  siteType: ["betlab.ca"]
  },
  {
    text: "Cazimbo",
    value: "cazimbo",
    siteType: ["betdatapro.com"]
  },
  {
    text: "GrandWin",
    value: "grandWin",
    siteType: ["betdatapro.com"]
  },
  {
    text: "Orbet",
    value: "orbet",
    siteType: ["betdatapro.com"]
  },
  {
    text: "BetOnRed",
    value: "betOnRed",
    siteType: ["betdatapro.com"]
  },
  {
    text: "WPT",
    value: "wpt",
    siteType: ["betdatapro.com"]
  },
  {
    text: "SixDot",
    value: "sixDot",
    siteType: ["betdatapro.com"]
  },
  {
    text: "Other",
    value: "other",
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    text: "None",
    value: "none",
    siteType: ["betlab.ca","betdatapro.com"]
  },
]

const optionsConst = [
  // {
  //   value: "N/A",
  //   label: "N/A",
  //   rate: "N/A",
  // },
  {
    value: "Extremely Difficult",
    label: "Extremely Difficult",
    rate: "1",
  },
  {
    value: "Somewhat Difficult",
    label: "Somewhat Difficult",
    rate: "2",
  },
  {
    value: "Neither Difficult Nor Easy",
    label: "Neither Difficult Nor Easy",
    rate: "3",
  },
  {
    value: "Somewhat Easy",
    label: "Somewhat Easy",
    rate: "4",
  },
  {
    value: "Extremely Easy",
    label: "Extremely Easy",
    rate: "5",
  },
]

const questionsConst = [
  {
    id: "BetMGM",
    text: "BetMGM",
    options:optionsConst,
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    id: "Betano",
    text: "Betano",
    options:optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "Pointsbet",
    text: "Pointsbet",
    options:optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "BetRivers",
    text: "BetRivers",
    options:optionsConst,
    siteType: ["betlab.ca","betdatapro.com"]
  }, 
  {
    id: "NorthStar",
    text: "NorthStar",
    options:optionsConst,
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    id: "TonyBet",
    text: "TonyBet",
    options:optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "DraftKings",
    text: "DraftKings",
    options:optionsConst,
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    id: "Proline",
    text: "Proline",
    options:optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "FanDuel",
    text: "FanDuel",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "888",
    text: "888",
    options: optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "PowerPlay",
    text: "powerPlay",
    options: optionsConst,
    siteType: ["betlab.ca","betdatapro.com"]
  },
  {
    id: "Highflyer",
    text: "highflyer",
    options: optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "LeoVegas",
    text: "leoVegas",
    options: optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "Pinnacle",
    text: "pinnacle",
    options: optionsConst,
    siteType: ["betlab.ca"]
  },
  {
    id: "Betway",
    text: "betway",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "Cazimbo",
    text: "cazimbo",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "GrandWin",
    text: "grandWin",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "Orbet",
    text: "orbet",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "BetOnRed",
    text: "betOnRed",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "Sports Interaction",
    text: "sports interaction",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "WPT",
    text: "wpt",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  {
    id: "SixDot",
    text: "sixDot",
    options: optionsConst,
    siteType: ["betdatapro.com"]
  },
  
]

const sportsBettor = [
  {id:1,text:"I am primarily a sports bettor.",value:"sports bettor"},
  {id:2,text:"I am primarily a casino player.",value:"casino player"},
  {id:3,text:"I consider myself both a casino player and sports bettor.",value:"casino player and sports bettor"},
  {id:4,text:"This was the first time I have used an online gambling platform.",value:"first time used"},
]

const  Survey = () =>{ 
  const sitename = window.location.hostname
  
  let { id } = useParams<{ id: string }>()
  const Id = id ? Number(id) : Number("0");
  let { isSuccess: isSuccessData , data:surveyData } = useGetSingleSurveyQuery(+Id)
  if(Id == 0) {
    isSuccessData = false;
    surveyData = undefined;
  }
  const {data:userSurvey,refetch:userSurveyRefetch } = useGetUserSurveyQuery()
  const { isSuccess, data,refetch } = useGetUserQuery()
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null); 
  const [SaveSurvey] = useSaveSurveyMutation()
  const [UpdateSurvey] = useUpdateSurveyMutation()
  const { isAuthenticated } = useAuth()
  const [isNext, setIsNext] = useState(true)
  const [questions, setQuestions] = useState(questionsConst)
  const [options] = useState(optionsConst)
  const [casinos, setCasinos] = useState<string[]>([])
  const [signedUpCasinos, setSignedUPCasinos] = useState<string[]>([])
  const [answersSignupProcess, setAnswersSignupProcess] = useState<any>({})
  const [answersDepositProcess, setAnswersDepositProcess] = useState<any>({})
  const [answersExperience, setAnswersExperience] = useState<any>({})
  const [answersSportsGambling, setAnswersSportsGambling] = useState<any>({})
  const [fname, setFname] = useState("")
  const [lname, setLname] = useState("")
  const [email, setEmail] = useState("")
  const [favouriteBook, setFavouriteBook] = useState("")
  const [comments, setComments] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [isError, setIsError] = useState(false)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [open, setOpen] = useState(false)
  const [openUpdate, setOpenUpdate] = useState(false)
  const [respData, setRespData] = useState<any>({})
  const [isPageLoaded, setIsPageLoaded] = useState(false)

  useEffect(() => {
     if(isSuccess && data ){
      if(data.isSurveyDone && Id == 0) setOpenUpdate(true)
        setFname(data.first_name)
        setLname(data.last_name)
        setEmail(data.email)
     }
  },[data,isSuccess]
  )

  useEffect(() => {
    if (isSuccessData && surveyData) {
      setIsNext(false)
      setAnswersSignupProcess(surveyData.answersSignupProcess)
      setAnswersDepositProcess(surveyData.answersDepositProcess)
      setAnswersExperience(surveyData.answersExperience)
      setAnswersSportsGambling(surveyData.answersSportsGambling)
      setFname(surveyData.firstName)
      setLname(surveyData.lastName)
      setEmail(surveyData.email)
      setComments(surveyData.comments)
      setFavouriteBook(surveyData.favouriteBook)
      
      setCasinos(surveyData.casinos.split(","))
      if(surveyData.birthDate) setBirthDate(handelDate(moment(surveyData.birthDate)))
      if(surveyData.signupCasinos) {
        const newCasinos = surveyData.signupCasinos.split(',')
        setSignedUPCasinos(newCasinos)
        setQuestions(questionsConst.filter((casino:any) => newCasinos.includes(casino.text)))
      }
      
      setTimeout(() => setIsPageLoaded(true) , 2000)
    }
  }, [
    isSuccessData,
    surveyData,
  ])

  const handleCasinos = (e: {
    target: { value: string; checked: boolean }
  }) => {
    const { value, checked } = e.target
    if (checked) {
      setCasinos((preCasino: string[]) => [...preCasino, value])
    } else {
      setCasinos(casinos.filter((casino) => casino !== value))
    }
  }

  const handleSigndUpCasinos =  (e: {
    target: { value: string; checked: boolean }
  }) => {
    const { value, checked } = e.target
    if (checked) {
       setSignedUPCasinos((preCasino: string[]) => {
            const newCasinos = [...preCasino, value];
            setQuestions(questionsConst.filter((casino:any) => newCasinos.includes(casino.text)))
            return newCasinos
      })
    } else {
      const newCasinos = signedUpCasinos.filter((casino) => casino !== value);
      setSignedUPCasinos(newCasinos)
      setQuestions(questionsConst.filter((casino:any) => newCasinos.includes(casino.text)))
    }
  }

  const handleSignupProcessChange = (
    event: { target: { value: any } },
    questionId: any,
  ) => {
    const { value } = event.target
    setAnswersSignupProcess((prevAnswers: any) => ({
      ...prevAnswers,
      [questionId]: value,
    }))
  }

  const handleDepositProcessChange = (
    event: { target: { value: any } },
    questionId: any,
  ) => {
    const { value } = event.target
    setAnswersDepositProcess((prevAnswers: any) => ({
      ...prevAnswers,
      [questionId]: value,
    }))
  }

  const handleExperienceChange = (
    event: { target: { value: any } },
    questionId: any,
  ) => {
    const { value } = event.target
    setAnswersExperience((prevAnswers: any) => ({
      ...prevAnswers,
      [questionId]: value,
    }))
  }

  const handleSportsGamblingChange = (
    event: { target: { value: any } },
    questionId: any,
  ) => {
    const { value } = event.target
    setAnswersSportsGambling((prevAnswers: any) => ({
      ...prevAnswers,
      [questionId]: value,
    }))
  }

  const handelDate = (dateobj: any) => {
    const y = dateobj?.get("year")
    const m =
      dateobj?.get("month") || dateobj?.get("month") === 0
        ? dateobj?.get("month") + 1
        : 0
    const d = dateobj?.get("date")
    return [y, m, d].join("-")
  }

  const handleClose = () => {
    setOpen(false)
    navigate("/")
    refetch()
    userSurveyRefetch()
    return false
  }

  
  const handleUpdateSurey = () => {
    setOpenUpdate(false)
    if(userSurvey){
      window.location.href = `${window.location.origin.toString()}/survey/${userSurvey.id}`
    }
    return false
  }
  const handleCloseUpdate = () => {
    setOpenUpdate(false)
    navigate("/")
    return false
  }

 const handleNext = () => {
  if(signedUpCasinos.length == 0) { 
    setError("You must answer all questions to proceed.")
    setIsError(true)
    return
   }
   setError("")
   setIsError(false)
   setIsNext(false)
   if(ref.current) ref.current.style.display = 'block'
 }
 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsError(false)
    setError("")
    if (casinos.length <= 0) {
      setError("Select at least a casino/sport book member option")
      setIsError(true)
      return false
    }
    if (signedUpCasinos.length <= 0) {
      setError("Select at least a casino/sport book sigup for Betdata Pro")
      setIsError(true)
      return false
    }
    
    if (birthDate == "") {
      setError("Please Select your birthdate")
      setIsError(true)
      return false
    }

    setSubmitting(true)
    if(submitting) return 
    const formData = new FormData(event.currentTarget)
    formData.append("birthDate", birthDate)
    formData.append("casinos", casinos.toString())
    formData.append("signedUpCasinos", signedUpCasinos.toString())
    formData.append(
      "answersSignupProcess",
      JSON.stringify(answersSignupProcess),
    )
    formData.append(
      "answersDepositProcess",
      JSON.stringify(answersDepositProcess),
    )
    formData.append("answersExperience", JSON.stringify(answersExperience))
    formData.append(
      "answersSportsGambling",
      JSON.stringify(answersSportsGambling),
    )
    if(formData.get("comments") == "") {
      formData.set('comments','NA')
    }
    try {
      type GenericObject = { [key: string]: any }
      const formValues: GenericObject = {}
      for (let pair of formData.entries()) {
        formValues[pair[0]] = pair[1]
      }

     // console.log("formValues ",formValues);
      // return false
      if(Id > 0){
        const updateResp = await UpdateSurvey(formValues).unwrap()
        setRespData(updateResp)
        setSubmitting(false)
        setOpen(true)
      }else{
        const saveResp = await SaveSurvey(formValues).unwrap()
        setRespData(saveResp)
        setSubmitting(false)
        setOpen(true)
        
      }
      
    } catch (error: any) {
      setSubmitting(false)
      setIsError(true)
      setError(
        error.data.message,
      )
      console.log("error ", error)
    }
  }

    return (
    <Layout>
       {!isAuthenticated && Id <= 0 && <PopupModal /> }
         <header className="section_header46">
            <div className="padding-global mobile">
            <div className="container-large">
                <div className="padding-section-small">
                <div className="max-width-large">
                    <div className="margin-bottom margin-small">
                    <h1><strong>Betdata Pro Market Research</strong></h1>
                    </div>
                    <p className="text-size-medium">Please answer the below questions honestly and accurately:</p>
                </div>
                </div>
            </div>
            </div>
         </header>
         <div className="container">
         <div className="form-wrap">
          <p className="title">Survey</p>
          <div className="survey-form-block w-form" id={isPageLoaded ? 'myDiv' : 'loadingId'}>
            <form id="wf-form-Survey-form" name="wf-form-Survey-form" onSubmit={handleSubmit} data-name="Survey form" method="get" className="survey-form" data-wf-page-id="652fca50e818bec7512c176f" data-wf-element-id="cf5f38a6-98bd-09dc-f038-3a5d43c1002f">
              <div className="subtitle-wrap">
                <p className="subtitle">BetLab Market Research</p>
                <p className="paragraph-4">Please answer the below questions honestly and accurately</p>
              </div>
              <label data-htmlfor="1.-First-Name">1. First Name.</label>
              <input type="text" className="form-field w-input" maxLength={256} name="firstName" data-name="1 First Name" placeholder="" id="1.-First-Name" value={fname} onChange={(e) => setFname(e.target.value)}  required />
              <label data-htmlfor="2.-Last-Name">2. Last Name.</label>
              <input type="text" className="form-field w-input" maxLength={256} name="lastName" data-name="2 Last Name" placeholder="" id="2.-Last-Name" value={lname} onChange={(e) => setLname(e.target.value)}  required/>
              <label data-htmlfor="3.-Email-Address">3. Email Address.</label>
              <input type="email" className="form-field w-input" maxLength={256} name="email" data-name="3 Email Address" placeholder="" id="3.-Email-Address" value={email} onChange={(e) => setEmail(e.target.value)} required/>
              <label data-htmlfor="4.-Date-of-Birth">4. Date of Birth.</label>
              <LocalizationProvider dateAdapter={AdapterMoment}>
                  <DatePicker
                    sx={{ width: "100%" }}
                    label=""
                    disableFuture
                    onChange={(newValue) => setBirthDate(handelDate(newValue))}
                    className="birthDate"
                    value={isSuccessData ? moment(surveyData.birthDate) : null}
                  />
                </LocalizationProvider>
              <div className="radio-5">
                <label data-htmlfor="4.-Email-Address">5. Do you consider yourself a sports bettor, casino player, or both?</label>
                {sportsBettor.map((item) => (
                    <label key={item.id} className="radio-button-field w-radio">
                    <div className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-button w-radio-input ${surveyData?.sportsBettor == item.value ? 'w--redirected-checked' : ''} ` }></div>
                    <input  type="radio" id={`I-am-primarily-a-sports-bettor-${item.id}`} name="sportsBettor" value={item.value}  required style={{opacity:0,position:'absolute',zIndex:-1}}/>
                    <span className="radio-button-label w-form-label" data-htmlfor={`I-am-primarily-a-sports-bettor-${item.id}`}>{item.text}</span>
                  </label>
                ))}
                
              </div>
              <div className="checkbox-6">
                <label data-htmlfor="4.-Email-Address">6. Prior to the completion of this research activity, of which sports books or online casinos were you already a member?</label>
                { casinosOptions.map((item) => (
                  item.siteType.includes(sitename) ? 
                  ( <label className="w-checkbox checkbox-field" key={item.value}>
                  <div className={`w-checkbox-input w-checkbox-input--inputType-custom checkbox-7 ${surveyData?.casinos.includes(item.value) 
                                       ? "w--redirected-checked"
                                       : ""} `}></div>
                  <input  onChange={handleCasinos} value={item.value} type="checkbox" name={item.value} style={{opacity:0,position:'absolute',zIndex:-1}}  />
                  <span className="checkbox-label w-form-label" >{item.text}</span>
                </label>) 
                : null
                ) )}
              </div>

              <div className="checkbox-6">
                <label data-htmlfor="4.-Email-Address">7. What sportsbooks/casinos did you sign-up for through Betdata Pro?</label>
                { questionsConst.map((item) => (
                  item.siteType.includes(sitename) ? (
                    <label className="w-checkbox checkbox-field" key={item.id}>
                 <div className={`w-checkbox-input w-checkbox-input--inputType-custom checkbox-7 ${surveyData?.signupCasinos.includes(item.text) 
                                      ? "w--redirected-checked"
                                      : ""} `}></div>
                 <input  onChange={handleSigndUpCasinos} checked={surveyData?.signupCasinos.includes(item.text) ? true : undefined} value={item.text} type="checkbox" name={item.text} style={{opacity:0,position:'absolute',zIndex:-1}}  />
                 <span className="checkbox-label w-form-label" >{item.text}</span>
               </label>
                  ) 
                  :  null
                ) )}
              </div>
              <div ref={ref} style={{display:isNext ? 'none' : 'block'}}>  
                <div className="radio-7">
                  <label data-htmlfor="4.-Email-Address">
                    8. On a scale of 1-5, rate the relative ease of the signup process for each book.
                    </label>
                  <div className="radio-grid">
                    <p id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1008f-512c176f" className="paragraph-3">0</p>
                    {options.map((column) => (
                      <p key={column.label} id={column.label}>{column.rate}</p>
                    ))}
                  { questions.map((row) => (
                    <>
                    <p key={row.text} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009d-512c176f">{row.text}</p>
                    { row.options.map((option:any) => (
                      <label key={option.value} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009f-512c176f" className="radio w-radio">
                      <div className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-btn w-radio-input ${answersSignupProcess[row.id] == option.value ? "w--redirected-checked" : ""}`}></div>
                      <input required type="radio" checked={answersSignupProcess[row.id] == option.value ? true: false} id="n-a" name={`question-${row.id}-signup}`} value={option.value} data-name="7. BetRivers" style={{opacity:0,position:'absolute',zIndex:-1}} onChange={(event) =>
                                handleSignupProcessChange(event, row.id)
                              }/>
                      <span className="hide w-form-label" data-htmlfor="n-a">Hide</span>
                    </label>
                    ))}
                      </>
                  ))}
                  </div>
                </div>
                <div className="radio-7">
                  <label data-htmlfor="4.-Email-Address">
                    9. On a scale of 1-5, rate the relative ease of making a deposit.
                    </label>
                  <div className="radio-grid">
                    <p id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1008f-512c176f" className="paragraph-3">0</p>
                    {options.map((column) => (
                      <p key={column.label} id={column.label}>{column.rate}</p>
                    ))}
                  { questions.map((row) => (
                    <>
                    <p key={row.text} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009d-512c176f">{row.text}</p>
                    { row.options.map((option :any) => (
                      <label key={option.value} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009f-512c176f" className="radio w-radio">
                      <div className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-btn w-radio-input ${answersDepositProcess[row.id] == option.value ? "w--redirected-checked" : ""}`}></div>
                      <input required type="radio" checked={answersDepositProcess[row.id] == option.value ? true :false} id="n-a" name={`question-${row.id}-deposit}`} value={option.value} data-name="7. BetRivers" style={{opacity:0,position:'absolute',zIndex:-1}} onChange={(event) =>
                                handleDepositProcessChange(event, row.id)
                              }/>
                      <span className="hide w-form-label" data-htmlfor="n-a">Hide</span>
                    </label>
                    ))}
                      </>
                  ))}
                  </div>
                </div>
                <div className="radio-8">
                  <label data-htmlfor="4.-Email-Address-2">10. On a scale of 1-5 rate your overall experience with each book, with 5 being the best and 1 being the worst.</label>
                  <div className="radio-grid">
                    <p id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1008f-512c176f" className="paragraph-3">0</p>
                    {options.map((column) => (
                      <p key={column.label} id={column.label}>{column.rate}</p>
                    ))}
                  { questions.map((row) => (
                    <>
                    <p key={row.text} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009d-512c176f">{row.text}</p>
                    { row.options.map((option :any) => (
                      <label key={option.value} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009f-512c176f" className="radio w-radio">
                      <div className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-btn w-radio-input ${answersExperience[row.id] == option.rate ? "w--redirected-checked" : ""}`}></div>
                      <input required type="radio" checked={answersExperience[row.id] == option.rate ? true : false} id="n-a" name={`question-${row.id}-experiance}`} value={option.rate} data-name="7. BetRivers" style={{opacity:0,position:'absolute',zIndex:-1}} onChange={(event) =>
                                handleExperienceChange(event, row.id)
                              }/>
                      <span className="hide w-form-label" data-htmlfor="n-a">Hide</span>
                    </label>
                    ))}
                      </>
                  ))}
                  </div>
                </div>
                <div className="radio-9">
                  <label data-htmlfor="4.-Email-Address">11. How likely are you to continue using each book for gambling?</label>
                  <div className="radio-grid">
                    <p id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1008f-512c176f" className="paragraph-3">0</p>
                    {options.map((column) => (
                      <p key={column.label} id={column.label}>{column.rate}</p>
                    ))}
                  { questions.map((row) => (
                    <>
                    <p key={row.text} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009d-512c176f">{row.text}</p>
                    { row.options.map((option:any) => (
                      <label key={option.value} id="w-node-cf5f38a6-98bd-09dc-f038-3a5d43c1009f-512c176f" className="radio w-radio">
                      <div className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-btn w-radio-input ${answersSportsGambling[row.id] == option.rate ? "w--redirected-checked" : ""}`}></div>
                      <input required type="radio" checked={answersSportsGambling[row.id] == option.rate ? true :false} id="n-a" name={`question-${row.id}-sportgambling}`} value={option.rate} data-name="7. BetRivers" style={{opacity:0,position:'absolute',zIndex:-1}} onChange={(event) =>
                                handleSportsGamblingChange(event, row.id)
                              }/>
                      <span className="hide w-form-label" data-htmlfor="n-a">Hide</span>
                    </label>
                    ))}
                      </>
                  ))}
                  </div>
                </div>
                <label data-htmlfor="10.-Which-sportsbook-is-your-favourite-and-why">12. What is your favorite platform??</label>
                <select id="field-4" name="favouriteBook" data-name="favouriteBook" className="form-input is-select-input w-select" value={favouriteBook} onChange={(e) => setFavouriteBook(e.target.value)} required>
                    <option value="">Select one...</option>
                    {questionsConst.map((item) => (
                      item.siteType.includes(sitename) ? (
                        <option key={item.id} value={item.text}>{item.text}</option>
                      ) : null
                      ))}
                </select>
                <label data-htmlfor="Any-other-comments">13. Any other comments?</label>
                <textarea placeholder="" maxLength={5000} id="Any-other-comments" name="comments" data-name="comments" className="form-field w-input" value={comments} onChange={(e) => setComments(e.target.value)}>
                </textarea>
                <div className="subtitle-wrap marg-t">
                  <p className="subtitle">Consents and Contact Info</p>
                  <p className="paragraph-4">Please complete the consent below, indicating you accept the terms and conditions from Betdata Pro</p>
                </div>
                <label data-htmlfor="Any-other-comments">Consent:</label>
                <label className="w-checkbox checkbox-field">
                  <div className="w-checkbox-input w-checkbox-input--inputType-custom checkbox-7 w--redirected-checked"></div>
                  <input type="checkbox" id="Terms-and-Conditions" name="Terms-and-Conditions" data-name="Terms And Conditions" required checked style={{opacity:0,position:'absolute',zIndex:-1}} />
                  <span className="checkbox-label w-form-label" data-htmlfor="Terms-and-Conditions">I accept the Betdata Pro <NavLink to="/terms" target="__blank">terms and conditions</NavLink></span>
                </label>
                <input type="submit" value={!submitting ? Id > 0 ? "Update" : "Submit" : "Please wait"} className="button  w-button" />
              </div>  
              {isNext && (
                   <div>
                   <input type="button" value="Next" onClick={handleNext} className="button  w-button" />
                  </div>
              )}
             
            </form>
             {isError && (
                  <div className="error-message-2 w-form-fail">
                  <div>{error}</div>
                </div>
              )}
            
          </div>
        </div>
      </div>
      <Dialog
          open={openUpdate}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          className="confirmDialog"
          PaperProps={{
            style: {
              backgroundColor: "#3375ed",
              boxShadow: "none",
            },
          }}
        >
          <DialogTitle id="alert-dialog-title" color="#fff">
           You have already submmited survey 
          </DialogTitle>
          <DialogContent sx={{ color: "#fff" }}>
           Would like to update the survey response ?
          </DialogContent>
          <DialogActions>
          <Button
              onClick={handleUpdateSurey}
              sx={{ mt: 3, mb: 2, color: "#000", backgroundColor: "#fff" }}
            >
             Yes Procced
            </Button>
            <Button
              onClick={handleCloseUpdate}
              sx={{ mt: 3, mb: 2, color: "#000", backgroundColor: "#fff" }}
            >
              Not yet
            </Button>
          </DialogActions>
      </Dialog>
      <Dialog
          open={open}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          className="confirmDialog"
          PaperProps={{
            style: {
              backgroundColor: "#3375ed",
              boxShadow: "none",
            },
          }}
        >
          <DialogTitle id="alert-dialog-title" color="#fff">
            Thank you for submitting your survey {respData.firstName}{" "}
            {respData.lastName}
          </DialogTitle>
          <DialogContent sx={{ color: "#fff" }}>
            Please take a screenshot of this submission confirmation.
            <Typography fontWeight="bold" mt={4}>
              Survey ID : {respData.responseId}{" "}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleClose}
              sx={{ mt: 3, mb: 2, color: "#000", backgroundColor: "#fff" }}
            >
              Close
            </Button>
          </DialogActions>
      </Dialog>
      </Layout>
    )
}   

export default Survey
