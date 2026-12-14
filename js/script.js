gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(min-width: 769px)", () => {
    const locoScroll = new LocomotiveScroll({
      el: document.querySelector("#main"),
      smooth: true
    });
    locoScroll.on("scroll", ScrollTrigger.update);
    ScrollTrigger.scrollerProxy("#main", {
      scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
      }, 
      getBoundingClientRect() {
        return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
      },
      pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
    });
    const onRefresh = () => locoScroll.update();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();

    gsap.to("#bottle", {
      rotate: -15,
      scrollTrigger: {
        trigger: "#bottle",
        scroller: "#main",
        start: "top 5%",
        end: "top -416%",
        scrub: true,
        pin: true
      }
    });

    gsap.to("#bottle", {
     scale: 0.5,
     scrollTrigger: {
      trigger: "#page5 h1",
      scroller: "#main",
      start: "top 430%",
      end: "top -430%",
      scrub: true,
      pin: true
    }
    });

    let t1 = gsap.timeline();
    t1.from("#main #page1_dog_image", {
      opacity: 0,
      duration: 1,
      scale: 0.1,
    });

    t1.from("#bottle", {
      opacity: 0,
      duration: 1,
      scale: 0.2,
    });

    t1.from("#nav_top>button", {
      xPrecent:200,
    });

    gsap.from("#page2_part1>button",{
      scrollTrigger: {
        trigger: ("#page2_part1>button"),
        scroller: ("#main"),
        start: "top 70%",
      },
      xPrecent:-300,
      duration:1,
    });

    gsap.from("#page6_part6>button",{
      scrollTrigger: {
        trigger: ("#page6_part2>button"),
        scroller: ("#main"),
        start: "top 70%",
      },
      xPrecent:600,
      duration:1,
    });

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      locoScroll.destroy();
    };
});

mm.add("(max-width: 768px)", () => {
    const main = document.querySelector("#main");
    const page1 = document.querySelector("#page1");
    const heroHeading = document.querySelector("#page1 h1");
    const bottle = document.querySelector("#bottle");
    const targetBottle = document.querySelector("#image33");

    const syncMobileLayout = () => {
      if (!page1 || !heroHeading || !bottle) return;
      const headingBottom = heroHeading.offsetTop + heroHeading.offsetHeight;
      const bottleTop = Math.max(headingBottom + 14, 190);
      const bottleLeft = (window.innerWidth - bottle.offsetWidth) / 2;
      document.documentElement.style.setProperty("--bottle-top", bottleTop + "px");
      document.documentElement.style.setProperty("--bottle-left", bottleLeft + "px");
      const minHeroHeight = bottleTop + bottle.offsetHeight + 28;
      page1.style.minHeight = Math.max(window.innerHeight, minHeroHeight) + "px";
    };

    syncMobileLayout();

    const getMetrics = () => {
      const mainRect = main.getBoundingClientRect();
      const targetRect = targetBottle.getBoundingClientRect();
      const bottleH = bottle.offsetHeight || 240;
      const targetH = targetBottle.offsetHeight || 165;

      const bottleTopInMain = bottle.offsetTop;
      const bottleCenterInDoc = mainRect.top + window.scrollY + bottleTopInMain + bottleH / 2;
      const targetCenterInDoc = targetRect.top + window.scrollY + targetRect.height / 2;

      const laneWidth = Math.min(124, Math.max(88, window.innerWidth * 0.26));
      const laneCenterX = window.innerWidth - laneWidth / 2;
      const laneOffsetX = laneCenterX - window.innerWidth / 2;

      const laneBottleHeight = Math.min(84, laneWidth * 0.96);
      const laneScale = laneBottleHeight / bottleH;
      const targetScale = targetH / bottleH;

      const targetCenterX = targetRect.left + targetRect.width / 2;
      const endOffsetX = targetCenterX - window.innerWidth / 2;

      const pinDistance = Math.max(200, targetCenterInDoc - bottleCenterInDoc);

      return {
        bottleTopInMain,
        pinDistance,
        laneOffsetX,
        laneScale,
        targetScale,
        endOffsetX,
      };
    };

    const t1 = gsap.timeline();
    t1.from("#main #page1_dog_image", {
      opacity: 0,
      duration: 0.8,
      scale: 0.2,
    });

    t1.from(bottle, {
      opacity: 0,
      y: 28,
      duration: 0.8,
    });

    const bottleScrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: main,
        start: "top top",
        end: () => "+=" + getMetrics().pinDistance,
        scrub: true,
        pin: bottle,
        invalidateOnRefresh: true,
      },
    });

    bottleScrollTl
      .fromTo(
        bottle,
        { x: 0, rotation: 0, scale: 1 },
        {
          x: () => getMetrics().laneOffsetX,
          rotation: -15,
          scale: () => getMetrics().laneScale,
          duration: 0.08,
          ease: "power1.inOut",
        }
      )
      .to(bottle, {
        x: () => getMetrics().laneOffsetX,
        rotation: -15,
        scale: () => getMetrics().laneScale,
        duration: 0.78,
        ease: "none",
      })
      .to(bottle, {
        x: () => getMetrics().endOffsetX,
        rotation: -15,
        scale: () => getMetrics().targetScale,
        duration: 0.14,
        ease: "power1.inOut",
      });

    gsap.from("#page2_part1>button", {
      scrollTrigger: {
        trigger: "#page2_part1>button",
        start: "top 85%",
      },
      opacity: 0,
      x: -40,
      duration: 0.7,
    });

    gsap.from("#page6_part2>button", {
      scrollTrigger: {
        trigger: "#page6_part2>button",
        start: "top 85%",
      },
      opacity: 0,
      x: 40,
      duration: 0.7,
    });

    let resizeTimer;
    const onRefreshInit = () => {
      syncMobileLayout();
    };
    const onResizeOrOrient = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };
    const onLoadRefresh = () => ScrollTrigger.refresh();

    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
    window.addEventListener("load", onLoadRefresh);
    window.addEventListener("resize", onResizeOrOrient);
    window.addEventListener("orientationchange", onResizeOrOrient);
    if (document.fonts) {
      if (document.fonts.ready) {
        document.fonts.ready.then(onLoadRefresh);
      }
      if (document.fonts.addEventListener) {
        document.fonts.addEventListener("loadingdone", onLoadRefresh);
      }
    }

    return () => {
      clearTimeout(resizeTimer);
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      window.removeEventListener("load", onLoadRefresh);
      window.removeEventListener("resize", onResizeOrOrient);
      window.removeEventListener("orientationchange", onResizeOrOrient);
      if (document.fonts && document.fonts.removeEventListener) {
        document.fonts.removeEventListener("loadingdone", onLoadRefresh);
      }
      document.documentElement.style.removeProperty("--bottle-top");
      document.documentElement.style.removeProperty("--bottle-left");
      page1.style.minHeight = "";
      gsap.set(bottle, { clearProps: "all" });
    };
});