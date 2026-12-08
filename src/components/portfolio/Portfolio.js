import React from 'react';
import {Box, Grid} from "@mui/material";
import PortfolioBlock from "./PortfolioBlock";
import {info} from "../../info/Info";

export default function Portfolio() {
    return (
        <Box display={'flex'} flexDirection={'column'} alignItems={'center'} mt={'3rem'} px={'1.5rem'}>
            <Box component={'p'} maxWidth={'700px'} textAlign={'center'} fontSize={'1rem'} lineHeight={1.6}
                 p={'1rem 1.5rem'} mb={'3rem'} borderRadius={'0.5rem'}
                 sx={{border: '1px solid', borderColor: info.baseColor}}>
                🚧 {info.portfolioNote}
            </Box>
            <Grid container display={'flex'} justifyContent={'center'} spacing={4}>
                {info.portfolio.map((project, index) => (
                    <Grid item xs={12} md={6} key={index}>
                        <PortfolioBlock {...project}/>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}