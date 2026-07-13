import { NavLink } from "react-router-dom"
import { useGetUserBaQuery } from "../../services/surveyApi"

interface studyProps {
    isAuthenticated :boolean,
    baSlug? : any,
    className :string,
    label: string
}

export const StudiesMenu = ({isAuthenticated,baSlug,className,label}:studyProps) => {
    const {data} = isAuthenticated ? useGetUserBaQuery() : {data:undefined}
    if(data){
        if(data.data) localStorage.setItem('baSlug',data.data.slug)
    }
    return (
        <>
        {
            data && data.data ? (
            <NavLink to={data.data.slug == 'playcan' ? '/studies': `/${data.data.slug}`} className={className}>
            {label}
            </NavLink>) :
            baSlug ? (
            <NavLink to={baSlug == 'playcan' ? '/studies' : `/${baSlug}`} className={className}>
             {label}
            </NavLink>
            ) :
            ( 
            <NavLink to={`/studies`} className={className}>
            Active Studies
            </NavLink>
            )
        }
        </>
    )
}