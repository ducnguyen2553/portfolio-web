
import PROFILE_PIC from "../assets/images/profile.png";
import { ABOUT_ME } from "../utils/data.js"

const AboutMe = () => {
  return (
    <>
      <section id="about" className="container mx-auto px-8 py-16">
        <h4 className="block lg:hidden w-[200px] section-title text-left mb-16">About Me</h4>
        <div className="flex flex-col lg:flex-row gap-16 items-start justify-between">
          <div className="w-[300px] md:w-[370px] h-[350px] md:h-[428px] bg-orange-100/50 rounded-3xl mx-auto">
            <img src={PROFILE_PIC} alt="profile-pic" className="profile-pic" />
          </div>

          <div className="flex-1">
            <h4 className="hidden lg:block w-[200px] section-title text-left">
              About Me
            </h4>
            <p className="text-sm text-justify leading whitespace-pre-line mt-4">
              {ABOUT_ME.content}
              <hr />
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore est nobis perferendis ratione molestias illo
              accusantium non quis dolore vitae? A vel facere sapiente ratione vitae! Vitae sapiente qui quod suscipit aliquam
              eveniet consectetur beatae accusamus molestias odio dolores voluptatum voluptate consequuntur quisquam, vel magni
              velit modi aspernatur error odit aperiam sit. Minus omnis commodi, eveniet obcaecati neque quibusdam nesciunt
              reprehenderit cupiditate id magnam optio totam expedita laboriosam soluta facilis distinctio impedit voluptates
              exercitationem earum illum itaque. Veniam recusandae officia commodi, nulla soluta quos, eum excepturi ea molestiae
              ipsa accusamus reprehenderit possimus distinctio, mollitia vel earum dolorem dolores culpa impedit!
              <br />
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore est nobis perferendis ratione molestias illo
               beatae accusamus molestias odio dolores voluptatum voluptate consequuntur quisquam, vel magni
              velit modi aspernatur error odit aperiam sit. Minus omnis commodi, eveniet obcaecati neque quibusdam nesciunt
              reprehenderit cupiditate ipsa accusamus reprehenderit possimus distinctio, mollitia vel earum dolorem dolores culpa impedit!
            </p>

            <div className="flex gap-4 mt-6">
              {ABOUT_ME.socialLinks.map((item) => (
                <a key={item.label} className="cursor-pointer group">
                  <item.icon className="text-2xl text-secondary transition-transform duration-300 
                      group-hover:rotate-12 group-hover:scale-110 group-hover:translate-y-[-2px] group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutMe