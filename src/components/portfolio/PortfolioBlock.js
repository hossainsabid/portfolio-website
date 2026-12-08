import React from 'react';
import {Box} from "@mui/material";
import {info} from "../../info/Info";

function ProjectLink({href, icon, label}) {
    return (
        <Box component={'a'} href={href} target={'_blank'} rel={'noopener noreferrer'}
             p={'0.6rem 1.2rem'} borderRadius={'25px'} fontSize={'1rem'}
             sx={{border: '2px solid', borderColor: info.baseColor, color: 'inherit'}}>
            <i className={icon} aria-hidden="true"/> {label}
        </Box>
    );
}

export default function PortfolioBlock({title, description, tech, source, live, image}) {
    return (
        <Box display={'flex'} flexDirection={'column'} alignItems={'center'} textAlign={'center'}
             maxWidth={'600px'} mx={'auto'}>
            {image
                ? <Box component={'img'} src={image} alt={title} width={'100%'} borderRadius={'0.5rem'}
                       sx={{boxShadow: '0 .5rem 1rem rgba(0,0,0,0.4)'}}/>
                : <Box width={'100%'} py={'3.5rem'} borderRadius={'0.5rem'} fontSize={'3rem'}
                       sx={{background: info.gradient, boxShadow: '0 .5rem 1rem rgba(0,0,0,0.4)'}}>🛍️</Box>}
            <h1 style={{fontSize: '2rem', margin: '1.5rem 0 0.75rem'}}>{title}</h1>
            {description && <Box component={'p'} fontSize={'1rem'} lineHeight={1.6} mb={'1rem'}>{description}</Box>}
            {tech && <Box component={'p'} fontSize={'0.9rem'} mb={'1.5rem'} sx={{color: info.baseColor}}
                          fontFamily={'Courier New, Courier, monospace'}>{tech.join(' · ')}</Box>}
            <Box display={'flex'} gap={'1rem'} flexWrap={'wrap'} justifyContent={'center'}>
                {live && <ProjectLink href={live} icon={'fa fa-safari'} label={'Live Demo'}/>}
                {source && <ProjectLink href={source} icon={'fa fa-code'} label={'Source Code'}/>}
            </Box>
        </Box>
    );
}