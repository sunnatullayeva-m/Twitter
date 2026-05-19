import React from 'react';
import styles from '../ProfilePage/ProfilePage.module.scss';
import img from '../../assets/img.svg'
import header from '../../assets/header.svg'
import logo from '../../assets/logo.svg'
import home from '../../assets/home.svg'
import explore from '../../assets/explore.svg'
import notification from '../../assets/notification.svg'
import messages from '../../assets/messages.svg'
import profile from '../../assets/profile.svg'
import comment from '../../assets/comment.svg'
import retweet from '../../assets/retweet.svg'
import likes from '../../assets/like.svg'
import m from '../../assets/m.svg'
import sh from '../../assets/sh.svg'
import footer from '../../assets/footer.svg'






function ProfilePage() {
  return (
    <div className={styles.wrap}>

      <aside className={styles.l}>
        <img src={logo} alt="logo" className={styles.ico} />
        <div className={styles.menu}>
          <a href="#" ><img src={home} alt="" /> Home</a>
          <a href="#"><img src={explore} alt="" /> Explore</a>
          <a href="#"><img src={notification} alt="" /> Notifications</a>
          <a href="#"><img src={messages} alt="" /> Messages</a>
          <a href="#" className={styles.act}
          ><img src={profile} alt="" /> Profile</a>
        </div>
        <button className={styles.btn}>Tweet</button>
        
      </aside>

      

      <main className={styles.m}>
        <div className={styles.head}>
          <h3>Bobur</h3>
          <p>1,070 Tweets</p>
        </div>

        <div className={styles.ban}>
          <div className={styles.bg}>
            <img src={header} className={styles.bg} alt="" />
          </div>
          <div className={styles.row}>
            <img src={img} className={styles.av} />
            <button className={styles.ebtn}>Edit profile</button>
          </div>
        </div>

        <div className={styles.info}>
          <h2>Bobur</h2>
          <span className={styles.gray}>@bobur_mavlonov</span>
          <p className={styles.bio}>UX/UI designer at <a href="#">@abutechuz</a></p>

          <div className={styles.meta}>
            <span>📍 Mashhad, Eron</span>
            <span>🔗 t.me/bobur</span>
            <span>📅 Joined May 2020</span>
          </div>

          <div className={styles.fav}>
            <span><b>67</b> Following</span>
            <span><b>47</b> Followers</span>
          </div>
        </div>

        <div className={styles.tabs}>
          <span className={styles.tAct}>Tweets</span>
          <span>Tweets & replies</span>
          <span>Media</span>
          <span>Likes</span>
        </div>

        <div className={styles.post}>
          <img src={img} className={styles.postAv} />
          <div className={styles.pBody}>
            <h4>Bobur <span className={styles.gray}>@bobur_mavlonov · Apr 1</span></h4>
            <p>4-kursni tugatguncha hammasi bitta biznesim bo'lishi, uylanish uchun moddiy jihatdan to'la-to'kis tayyor bo'lishni reja qildim.</p>
            <div className={styles.acts}>
              <span><img src={comment} alt="" /> 10</span>
              <span><img src={retweet} alt="" /> 1</span>
              <span><img src={likes} alt="" /> 9</span>
            </div>
          </div>
        </div>

        <div className={styles.post}>
          <img src={img} className={styles.postAv} />
          <div className={styles.pBody}>
            <h4>Bobur <span className={styles.gray}>@bobur_mavlonov · Apr 1</span></h4>
            <p>Bizda shunaqa bir illat bor: gap bo'lsa bo'ldi, nima deyayotganimizga qarab ham o'tirmaymiz.

              Bitta biznes trener nito gapirib qo'ysa, hamma biznes trenerlar yomonga chiqadi slishkom aqlli odamlar nazdida.

              Gap faqat biznes trenerlar haqida emas.</p>
            <div className={styles.acts}>
              <span><img src={comment} alt="" /> 10</span>
              <span><img src={retweet} alt="" /> 1</span>
              <span><img src={likes} alt="" /> 9</span>
            </div>
          </div>
        </div>

        <div className={styles.post}>
          <img src={img} className={styles.postAv} />
          <div className={styles.pBody}>
            <h4>Bobur <span className={styles.gray}>@bobur_mavlonov · Apr 1</span></h4>
            <p>A bopti maskamasman</p>
            <img className={styles.footer} src={footer} alt="" />
            <div className={styles.acts}>
              <span><img src={comment} alt="" /> 10</span>
              <span><img src={retweet} alt="" /> 1</span>
              <span><img src={likes} alt="" /> 9</span>
            </div>
          </div>
        </div>



      </main>

      <aside className={styles.r}>
        <input type="text" placeholder="Search Twitter" className={styles.inp} />

        <div className={styles.box}>
          <h3>You might like</h3>
          <div className={styles.item}>
            <div className={styles.user}>
              <img src={m} alt="user" className={styles.uAv} />
              <div>
                <h4>Mushtariy</h4>
                <span className={styles.gray}>@mushtariy_666</span>
              </div>
            </div>
            <button className={styles.bbtn}>Follow</button>
          </div>

          <div className={styles.item}>
            <div className={styles.user}>
              <img src={sh} alt="user" className={styles.uAv} />
              <div>
                <h4>shuhratbek</h4>
                <span className={styles.gray}>@mrshukhrat</span>
              </div>
            </div>
            <button className={styles.bbtn}>Follow</button>
          </div>

          <a href="" style={{ textDecoration: 'none', marginTop: '20px' }} >Show more</a>

        </div>

        <div className={styles.box}>
          <h3>Trends for you</h3>
          <div className={styles.trend}>
            <span className={styles.gray}>Trending in Germany</span>
            <h4>Revolution</h4>
            <span className={styles.gray}>50.4K Tweets</span>
          </div>

          <div className={styles.trend}>
            <span className={styles.gray}>Trending in Germany</span>
            <h4>Revolution</h4>
            <span className={styles.gray}>50.4K Tweets</span>
          </div>

          <div className={styles.trend}>
            <span className={styles.gray}>Trending in Germany</span>
            <h4>Revolution</h4>
            <span className={styles.gray}>50.4K Tweets</span>
          </div>

          <a href="" style={{ textDecoration: 'none', marginTop: '20px' }} >Show more</a>


        </div>
        



      </aside>

    </div>
  );
}
export default ProfilePage