import React from 'react';

export default function ReplayBar({
    keyFrames,
    currentTime, isPlaying, 
    playBackSpeed,
    onCaptureFrame,
    onTogglePlay, onRewind, 
    onScrub,
    onChangeSpeed, onClearFrame
}){
    const maxTime = Math.max(0, keyFrames.length - 1);

    return (

        <section
            className='bento-card'
            style={{
                marginTop: "14px", padding: "14px 18px", display: "flex",  flexDirection: "column", gap: "12px",
            }}
        >
            {/*Transport Controls & Frame Capture */}
            <div
                style={{
                    display: 'flex', justifyContent: "space-between", alignItems: 'center', flexWrap: 'wrap', gap: '10px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <span className="section-label" style={{ marginBottom: '0px'}}>
                        Tactical Replay Studio
                    </span>

                </div>

            </div>

        </section>

    );

}