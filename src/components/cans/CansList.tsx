import { useEffect, useState } from "react"
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
//import {operators} from '../../utils/constants'

interface CansListProps {
  type?: string
  state?: string
  cans: any[]
}


export function CansList({ state, type, cans }: CansListProps) {
  const [data, setData] = useState(cans)
  useEffect(() => {
    let finalList = data
    if (state) {
      finalList = data.filter((item) => item.state.slug == state)
    }
    if (type) {
      finalList = finalList.filter((item) => item.type == type.toUpperCase())
    }
 
    finalList = finalList.filter((item) => item.status)
    finalList.sort((a, b) => a.sortOrder - b.sortOrder)
    setData(finalList)
  }, [type, cans, state])

  const getOperatorName = (file:any,_fileId:number,name:string): string =>{
    // const operator = operators.filter(item => item.fileId == fileId)
    // let operatorName = name 
    // if(operator.length > 0) operatorName = operator[0].name
    // return operatorName

    let operatorName = name ;
    if(file){
      if(file.name){
        operatorName = file.name;
      }
    }
    return operatorName
  }
  
  const convertUrl = (url :string) : string => {
   return  btoa(url)
  }

  return (
    <div className="portfolio5_component">
       <div className="portfolio5_list-wrapper">
        <div className="w-layout-grid portfolio5_list">
            {data.map((item) => {
              const image_url = item.file
                ? `${import.meta.env.VITE_STATIC_SERVER}${item.file.filename}`
                : ""
              const casinoLink = item.file?.id == 81 || item.file?.id == 28 || item.file?.id == 26 ? item.url : `https://playcan.ca/redirect?url=${convertUrl(item.url)}`;
              return (
                <div className="portfolio5_item" key={item.id}>
                    <a href={casinoLink} target="_blank" className="portfolio5_image-link w-inline-block">
                      <div className="portfolio5_image-wrapper">
                        <img loading="lazy" sizes="(max-width: 767px) 90vw, 43vw" src={image_url} alt="" className="portfolio5_image"/></div>
                    </a>
                    <a href={casinoLink} target="_blank" className="portfolio5_title-link w-inline-block">
                      <h3 className="heading-style-h5">{getOperatorName(item.file,item.file?.id,item.text)}</h3>
                    </a>
                    <div className="text-size-regular">{item.description}</div>
                  
                    <div className="portfolio5_button-wrapper">
                     <div>
                      <a href={casinoLink} target="_blank" className="button is-small w-button">
                      Start
                      </a>
                      </div>
                      <div className="can_instruction">
                      <Accordion sx={{
                          backgroundColor: "transparent",
                          boxShadow:"none"
                        }}>
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1a-content"
                        id="panel1a-header"
                        sx={{
                          display:'inline-flex'
                        }}
                      >
                      <div className="text-size-regular">Instructions</div>
                     </AccordionSummary>
                      <AccordionDetails>
                          <ol>
                            <li>Click “Start” Button</li>
                            <li>You will be redirected to {getOperatorName(item.file,item.file?.id,item.text)}. Follow the signup instructions on the {getOperatorName(item.file,item.file?.id,item.text)} website and create an account on their website.</li>
                            <li>Deposit and Play on their website.</li>
                            <li>Once your bets have been placed, provide a screenshot of your Welcome Email and BetSlip to your designated Betdata Pro Customer Service Ambassador.</li>
                            <li>Ensure you have completed the Betdata Pro feedback survey located at the top of this page.</li>
                            <li>Upon completion of the steps above you will be compensated in full for participation in this study.”</li>
                          </ol>
                        </AccordionDetails>
                        </Accordion>
                        </div>
                    </div>
                  </div>
              )
            })}
        </div>
       </div>
    </div>
               
   
  )
}
