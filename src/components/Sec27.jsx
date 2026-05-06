import React, { useEffect, useRef } from 'react';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import gsap from 'gsap';
import './sec27.css';

export default function Sec27() {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {

            const animateSlide = (slideEl) => {
                const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

                tl.fromTo(".swiper-slide-active h1", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55 })
                    .fromTo(".swiper-slide-active p", { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
                    .fromTo(".swiper-slide-active .abu, .swiper-slide-active .abu2", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }, "-=0.25")
                    .fromTo(".swiper-slide-active .tab1, .swiper-slide-active .tab2", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.65 }, "-=0.4")
                    .fromTo(".swiper-slide-active .shad", { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.5");
            };

            const swiper = new Swiper('.sec27-swiper', {
                speed: 700,
                mousewheel: { thresholdDelta: 30 },
                pagination: { el: '.swiper-pagination', clickable: true },
                on: {
                    afterInit: (sw) => animateSlide(sw.slides[sw.activeIndex]),
                    slideChangeTransitionStart: (sw) => animateSlide(sw.slides[sw.activeIndex]),
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className='sec27' ref={sectionRef}>
            <div className='swiper sec27-swiper'>
                <div className='swiper-wrapper'>
                    <div className='swiper-slide'>
                        <div className='box1'>
                            <h1>Gratis, Case Pelindung</h1>
                            <p>Dibuat dalam warna Vibrant Blue dengan bahan TPU fleksibel yang tidak mudah menguning,<br />
                                bisa digunakan posisi horizontal maupun vertikal, aman sekaligus menyenangkan.<sup>[12]</sup></p>
                            <div className='image'>
                                <img className='tab1' src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-1-swiper-pc.webp" alt="Case" />
                                <img className='abu' src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-bg-card-pc.webp" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='swiper-slide'>
                        <div className='box2'>
                            <h1>Pilihan Cerdas, Keyboard Fungsional</h1>
                            <p>Baik di kelas maupun di luar ruangan, XPAD 30E dengan keyboard siap jadi partner terbaik untuk produktivitasmu. <sup>[13]</sup></p>
                            <div className='image'>
                                <img className='tab2' src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-2-swiper-pc-v2.webp" alt="Keyboard" />
                                <img className='shad' src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-2-swiper-pc-shadow-v2.webp" alt="" />
                                <img className='abu2' src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-bg-card-pc.webp" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='swiper-pagination'></div>
            </div>
        </section>
    );
}