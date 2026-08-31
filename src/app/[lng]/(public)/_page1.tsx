// 'use client'
import React from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@iconify/react'
import Link from '@/components/Link'
import './page.scss'
import dayjs from 'dayjs'
import { getTranslations } from '@/i18n/server'
// import { useTranslations } from '@/i18n'
import Logos from '@/app/[lng]/(public)/components/Logos'
import { toThousands } from '@/utils'
import Potency from './components/Potency'
import ApplicationScenarios from '@/app/[lng]/(public)/components/ApplicationScenarios'
import Footer from '@/components/Footer'
import { getNews } from '@/apis'

import QueueAnimation from '@/components/ui/Animation/QueueAnimation'

import ScrollBgColor from '@/components/ui/Animation/ScrollBgColor'
import ScrollOpacity from '@/components/ui/Animation/ScrollOpacity'

import RWA from './components/RWA'

import Brand from './components/Brand'

export default async ({ params }) => {
    const { t } = await getTranslations(['index', 'common', 'menus', 'asset-list'])

    // const { t } = await getTranslations('menus')
    const itemsData = [
        // {
        //     label: t('index.invest'),
        //     key: '0',
        //     id: 'invest',
        // },
        {
            label: t(`index.assetPotential`),
            key: '1',
            id: 'potential',
        },
        {
            label: 'RWA',
            key: '2',
            id: 'RWA',
        },
        {
            label: 'HarbourX', //t('menus.user'),
            key: '3',

            id: 'HarbourX',
        },
        {
            label: t(`index.applicationScenarios`),
            key: '4',
            // href: '/user',
            // id:"投资"
            id: 'applicationScenarios',
        },
        {
            label: t(`index.safetyCompliance`),
            key: '5',
            // href: '/user',
            id: 'Safety',
        },
        {
            label: t(`index.partner`),
            key: '6',
            // href: '/user',
            id: 'partner',
        },
        {
            label: t(`index.newsInquiry`),
            key: '7',
            // href: '/user',
            id: 'news',
        },

        // {
        //     label: t('index.contactUs'),
        //     key: '8',
        //     // href: '/user',
        //     id: 'contact',
        // },
        // { label: t('common.selectedProjects'), key: '1', href: '/selected-projects' },
        // { label: t('common.solution'), key: '2', href: '/solution' },
        // { label: t('common.newsInformation'), key: '3', href: '/news-information' },
        // { label: t('common.aboutUs'), key: '4', href: '/about-us' },
        // { label: t('common.contactUs'), key: '5', href: '/contact-us' },
    ]

    // const { t } = await getTranslations(['index', 'common'])
    const { lng, id } = await params

    let { data = [] } = await getNews({
        page: 1,
        per: 3,
        type: 1,
    }).catch((error) => {
        console.log('error==', error)
        return {
            data: [],
        }
    })

    data = data.map((item: { cover_url: string }) => {
        const { cover_url = '' } = item

        return {
            ...item,
            cover_url: `${process.env.NEXT_PUBLIC_API_DOMAIN_NAME}${cover_url}`,
        }
    })

    return (
        <div className="home-page">
            {/* 首页满屏 */}

            {/* <QueueAnimation
                        transition={{
                            delay: 0.2,
                            duration: 0.2,
                            type: 'keyframes',
                        }}
                        className="pt-[150px]"
                    > */}

            <Brand />

            <div className="relative z-[1]">
                <QueueAnimation id="invest" className="box-border min-h-[100dvh] bg-[#fff] pt-[88px]">
                    <div className="flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                        <div className="flex-1">
                            <div className="flex w-[88px] items-center justify-between bg-[#f5f5f7] py-[10px] pr-[7px] pl-[12px] text-[10px] text-[#1d1d1f]">
                                {t('index.product')}

                                <Icon icon="uil:arrow-right" width="15" height="15" style={{ color: '#dddeea' }} />
                            </div>
                        </div>

                        <div className="mx-auto mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                            <div className="text-[45px] text-[#d1d1d1] md:h-[70px] md:text-[64px]">{t('index.invest')}</div>
                            <div className="text-[45px] text-[#d1d1d1] md:h-[70px] md:text-[64px]">{t('index.tokenization')}</div>
                            <div className="text-[45px] text-[#d1d1d1] md:h-[70px] md:text-[64px]">
                                {/* 现实世界资产 */}
                                {t('index.tokenizationDescription')}
                            </div>
                        </div>
                    </div>

                    <div className="box-sizing lsg:grid-cols-2 mt-[88px] grid grid-cols-1 gap-3 px-[16px] pt-[6px] pb-[16px] lg:grid-cols-3">
                        {/*                     
                        "realWorldAssetsCard": [
      {
        "title": "AUDIOFLOW",
        "pass": "音樂內容播放收益示例",
        "description": "本示例用於展示音樂使用收益呈現方式，收益來自版稅類資產在播放平臺上的收益分成。本示例不包含任何真實收益數據。",
        "assetType": "IP 資產",
        "liquidity": "每日認購/贖回"
      },
      {
        "title": "RENTEX",
        "pass": "物業租賃收益示例",
        "description": "本示例用於展示租賃類資產的收益呈現方式，收益來自租金回款分成方式。本示例不包含任何真實收益數據。",
        "assetType": "租賃類收益權",
        "liquidity": "按月回款"
      },
      {
        "title": "SOLARX",
        "pass": "太陽能發電收益示例",
        "description": "本示例用於展示新能源類資產的收益信息呈現方式，收益來自示例化的發電量結算。本示例不包含任何真實收益數據。",
        "assetType": "新能源收益權",
        "liquidity": "按日結算"
      }
    ], */}

                        {[
                            {
                                // tags: ['音乐IP', '版税'],
                                icon: '/assets/images/logo.png',
                                title: 'AUDIOFLOW',
                                pass: t('index.realWorldAssetsCard.0.pass'), //   '音乐内容播放收益示例',
                                description: t('index.realWorldAssetsCard.0.description'), //   '本示例用于展示音乐使用收益呈现方式，收益来自版税类资产在播放平台上的收益分成。本示例不包含任何真实收益数据。',
                                rate: '5.6',
                                miniInvestment: '10000',
                                assetType: t('index.realWorldAssetsCard.0.assetType'), // 'IP 资产',
                                liquidity: t('index.realWorldAssetsCard.0.liquidity'), //  '每日认购/赎回',
                                cutOffTime: 'T + 2',
                                bg: '#0088ff',
                                // href: '/token-service',
                            },
                            {
                                // tags: ['音乐IP', '版税'],
                                icon: '/assets/images/logo.png',
                                title: 'RENTEX',
                                pass: t('index.realWorldAssetsCard.1.pass'), //   '物业租赁收益示例',
                                description: t('index.realWorldAssetsCard.1.description'), //  '本示例用于展示租赁类资产的收益呈现方式，收益来自租金回款分成方式。本示例不包含任何真实收益数据。',
                                rate: '10',
                                // miniInvestment: '-',
                                assetType: t('index.realWorldAssetsCard.1.assetType'), // '租赁类收益权',
                                liquidity: t('index.realWorldAssetsCard.1.liquidity'), //'按月回款',
                                cutOffTime: 'T + 0',
                                bg: '#ff5f57',
                                // href: '/token-service',
                            },
                            {
                                // tags: ['音乐IP', '版税'],
                                icon: '/assets/images/logo.png',
                                title: 'SOLARX',
                                pass: t('index.realWorldAssetsCard.2.pass'), //  '太阳能发电收益示例',
                                description: t('index.realWorldAssetsCard.2.description'), //              '本示例用于展示新能源类资产的收益信息呈现方式，收益来自示例化的发电量结算。本示例不包含任何真实收益数据。',
                                rate: '24',
                                miniInvestment: '100,000',
                                assetType: t('index.realWorldAssetsCard.2.assetType'), //  '新能源收益权',
                                liquidity: t('index.realWorldAssetsCard.2.liquidity'), //  '按日结算',
                                cutOffTime: 'T + 1',
                                bg: '#ffae00',
                                // href: '/token-service',
                            },
                        ].map((item, index) => {
                            const {
                                href,
                                tags = [],
                                bg,
                                icon,
                                title,
                                pass,
                                description,
                                rate,
                                miniInvestment,
                                assetType,
                                liquidity,
                                cutOffTime,
                            } = item
                            return (
                                <Link
                                    key={index}
                                    href={href}
                                    className="box-sizing cursor-pointer border-1 border-[#d4d5e0] bg-[#fff] p-[32px] transition-all duration-300 hover:border-[#fff] hover:bg-[#fff] hover:shadow-[0_10px_20px_rgba(0,0,0,0.1)] focus:border-[#fff] focus:bg-[#fff] focus:shadow-[0_10px_20px_rgba(0,0,0,0.1)] active:border-[#fff] active:bg-[#fff] active:shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
                                >
                                    <div className="flex justify-end gap-2">
                                        {tags.map((item, index) => {
                                            return (
                                                <div key={index} className="border-1 border-[#dddeea] px-[8px] py-[4px] text-[10px]">
                                                    {item}
                                                </div>
                                            )
                                        })}
                                        {/* <div className="border-1 border-[#dddeea] px-[8px] py-[4px] text-[10px]">音乐IP</div>
                                <div className="border-1 border-[#dddeea] px-[8px] py-[4px] text-[10px]">版税</div> */}
                                    </div>
                                    <div className="mt-[21px] flex">
                                        <div
                                            style={{
                                                background: bg,
                                            }}
                                            className={`h-[64px] w-[64px] overflow-hidden rounded-full text-center text-[40px] leading-[64px] text-[white]`}
                                        >
                                            {title[0]}
                                            {/* <img src={icon} className="block h-[64px] w-[64px] overflow-hidden rounded-full" /> */}
                                        </div>
                                        <div className="ml-[16px] flex-1">
                                            <div className="text-[22px] text-[#1D1D1F]">{title}</div>
                                            <div className="text-[12px] text-[#6A6875]">{pass}</div>
                                        </div>
                                    </div>

                                    <div className="mt-[40px] flex justify-between">
                                        <div className="text-[12px] text-[#6A6875]">
                                            {t('rate', {
                                                ns: 'asset-list',
                                            })}
                                        </div>
                                        <div className="text-[12px] text-[#6A6875]">
                                            {t('minInvestment', {
                                                ns: 'asset-list',
                                            })}
                                        </div>
                                    </div>
                                    <div className="flex justify-between">
                                        <div className="text-[22px] text-[#1D1D1F]">{rate}%</div>
                                        <div className="text-[22px] text-[#1D1D1F]">{miniInvestment ? miniInvestment + ' USDT' : '-'}</div>
                                    </div>
                                    <div className="mt-[40px] text-[12px]">{description}</div>
                                    <div className="mt-[40px]">
                                        <div className="flex h-[31px] border-b border-[#e8e8e8] leading-[31px]">
                                            <div className="h-[31px] w-[80px] text-[10px] leading-[31px] text-[#6A6875]">
                                                {t('assetType', {
                                                    ns: 'asset-list',
                                                })}
                                            </div>
                                            <div className="h-[31px] flex-1 text-[10px] leading-[31px] text-[#1D1D1F]"> {assetType}</div>
                                        </div>
                                        <div className="flex h-[31px] border-b border-[#e8e8e8] leading-[31px]">
                                            <div className="h-[31px] w-[80px] text-[10px] leading-[31px] text-[#6A6875]">
                                                {t('mobility', {
                                                    ns: 'asset-list',
                                                })}
                                            </div>
                                            <div className="h-[31px] flex-1 text-[10px] leading-[31px] text-[#1D1D1F]"> {liquidity}</div>
                                        </div>
                                        <div className="flex h-[31px] leading-[31px]">
                                            <div className="h-[31px] w-[80px] text-[10px] leading-[31px] text-[#6A6875]">
                                                {t('cutoffTime', {
                                                    ns: 'asset-list',
                                                })}
                                            </div>
                                            <div className="h-[31px] flex-1 text-[10px] leading-[31px] text-[#1D1D1F]">{cutOffTime}</div>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>

                    {false ? (
                        <div className="box-border grid h-[auto] w-full grid-cols-1 gap-6 px-[16px] pt-[88px] md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    asset: 38270122,
                                    annualizedRate: '10%',
                                    amountInvested: 50,
                                    bg: 'bg-[url(/assets/images/asset-bg1.png)]',
                                },
                                {
                                    asset: 26270122,
                                    annualizedRate: '5.6%',
                                    amountInvested: 50,
                                    bg: 'bg-[url(/assets/images/asset-bg2.png)]',
                                },
                                {
                                    asset: 56270122,
                                    annualizedRate: '8%',
                                    amountInvested: 200,
                                    bg: 'bg-[url(/assets/images/asset-bg3.png)]',
                                },
                            ].map((item, index) => {
                                const { asset, annualizedRate, amountInvested, bg } = item
                                return (
                                    <div key={index} className={`gap-6 ${bg} bg-cover bg-center bg-no-repeat p-[30px]`}>
                                        <div>
                                            <span className="inline-block bg-[#f5f5f7] px-[12px] py-[8px] text-[10px] text-[#6a6875]">
                                                {/* 首次发行 */}
                                                {t(`index.assetCard.${index}.topTags.0`)}
                                            </span>
                                            <span className="ml-[10px] inline-block bg-[#f5f5f7] px-[12px] py-[8px] text-[10px] text-[#6a6875]">
                                                {/* 算力概念 */}
                                                {t(`index.assetCard.${index}.topTags.1`)}
                                            </span>
                                        </div>
                                        <div className="mt-[40px] text-[22px] text-[#1d1d1f]">
                                            {/* GPU 算力资产代币化 */}

                                            {t(`index.assetCard.${index}.title`)}
                                        </div>
                                        <div className="mt-[40px] text-[16px] text-[#6a6875]">
                                            {/* 智能合约自动执行收益分配，设备托管于 AWS / Google Cloud 等顶级数据中心。
                                             */}

                                            {t(`index.assetCard.${index}.description`)}
                                        </div>

                                        <div className="mt-[72px]">
                                            <div className="flex items-center border-b-1 border-[#d2d1d5] py-[16px]">
                                                <div className="w-[200px] text-[14px] text-[#6a6875]">
                                                    {/* 资产融资（美元） */}

                                                    {t(`index.assetCard.${index}.asset`)}
                                                </div>
                                                <div className="flex-1 text-[20px] text-[#1d1d1f]">{toThousands(asset)}</div>
                                            </div>
                                            <div className="flex items-center border-b-1 border-[#d2d1d5] py-[16px]">
                                                <div className="w-[200px] text-[14px] text-[#6a6875]">
                                                    {/* 年化收益率 */}
                                                    {t(`index.assetCard.${index}.annualYield`)}
                                                </div>
                                                <div className="flex-1 text-[20px] text-[#1d1d1f]">{annualizedRate}</div>
                                            </div>
                                            <div className="flex items-center border-b-1 border-[#d2d1d5] py-[16px]">
                                                <div className="w-[200px] text-[14px] text-[#6a6875]">
                                                    {/* 资产融资（美元） */}

                                                    {t(`index.assetCard.${index}.minimumInvestment`)}
                                                </div>
                                                <div className="flex-1 text-[20px] text-[#1d1d1f]">{amountInvested}</div>
                                            </div>
                                        </div>

                                        <div className="mt-[72px]">
                                            <span>
                                                {t(`index.assetCard.${index}.assetType`)}
                                                {/* 资产类型 */}:{t(`index.assetCard.${index}.assetTypeValue`)}
                                                {/* 算力资产  */}
                                            </span>
                                            <span className="ml-[20px]">
                                                {t(`index.assetCard.${index}.investorType`)}
                                                {/* 投资者类型 */}:{/* 个人投资者 */}
                                                {t(`index.assetCard.${index}.investorTypeValue`)}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : null}
                </QueueAnimation>

                <ScrollOpacity>
                    <QueueAnimation id="potential" className="box-border min-h-[100dvh] bg-[#fff] pt-[88px]">
                        <div className="flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                            <div className="flex-1">
                                <div className="flex w-[88px] items-center justify-between bg-[#f5f5f7] py-[10px] pr-[7px] pl-[12px] text-[10px] text-[#1d1d1f]">
                                    {/* 目标 */}

                                    {t(`index.target`)}
                                    <Icon icon="uil:arrow-right" width="15" height="15" style={{ color: '#dddeea' }} />
                                </div>
                            </div>

                            <div className="mx-[auto] mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                                <div className="text-[45px] leading-[70px] text-[#b4904e] md:h-[70px] md:text-[64px]">
                                    {/* 释放 */}
                                    {t(`index.release`)}
                                </div>
                                <div className="text-[45px] leading-[70px] text-[#b4904e] md:h-[70px] md:text-[64px]">
                                    {/* 资产潜能 */}
                                    {t(`index.assetPotential`)}
                                </div>
                            </div>
                        </div>

                        <div className="flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                            <div className="flex-1"></div>

                            <div className="mx-[auto] mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                                <div className="mt-[30px] box-border px-[20px] text-[16px] text-[#6a6875] md:mt-[27px] md:w-[400px] md:px-0">
                                    {/* 助力专业投资者与资产发起人，在受监管的、可互操作的架构内，高效构建链上金融产品全场景应用。 */}
                                    {t(`index.assetPotentialDescription`)}
                                </div>
                            </div>
                        </div>

                        <Potency />
                    </QueueAnimation>
                </ScrollOpacity>
                {/* <QueueAnimation
                    id="RWA"
                    // className="mt-[88px] box-border flex grid min-h-[100dvh] grid-cols-1 items-center justify-between bg-[url('/assets/images/rwa_bg.png')] bg-cover bg-center bg-no-repeat px-[15px] py-[96px] md:grid-cols-2"
                >
                    <div className="mt-[88px] box-border flex grid min-h-[100dvh] grid-cols-1 items-center justify-between bg-[url('/assets/images/rwa_bg.png')] bg-cover bg-center bg-no-repeat px-[15px] py-[96px] md:grid-cols-2">
                        <div className="flex-1">
                            <div className="flex w-[88px] items-center justify-between bg-[#f5f5f7] py-[10px] pr-[7px] pl-[12px] text-[10px] text-[#1d1d1f]">
                                {t(`index.direction`)}

                                <Icon icon="uil:arrow-right" width="15" height="15" style={{ color: '#dddeea' }} />
                            </div>
                            <div className="h-[230px] w-[150px] md:grid-cols-2"></div>
                        </div>

                        <div className="mx-[auto] mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                            <div className="text-[45px] text-[#fff] md:text-[64px]">{t(`index.whatIs`)}</div>
                            <div className="text-[45px] text-[#fff] md:text-[64px]">RWA</div>
                            <div className="mt-[13px] box-border px-[20px] text-[16px] text-[#fff] md:mt-[0px] md:px-0">
                                <div className="md:w-[400px]"> {t(`index.RWAdescription1`)}</div>

                                <div className="mt-[20px] md:w-[400px]"> {t(`index.RWAdescription2`)}</div>
                            </div>
                        </div>
                    </div>
                </QueueAnimation> */}
                {/* <QueueAnimation className="box-border flex min-h-[100dvh] items-center justify-between bg-[url('/assets/images/rwa_bg2.png')] bg-cover bg-center bg-no-repeat px-[15px] py-[96px]">
                    <div className="flex-1">
                        <div className="text-center text-[40px] text-[#fff]">
                            

                            {t(`index.WhyChooseRWA`)}
                        </div>
                        <div className="text-center text-[16px] text-[#fff]">
                      
                            {t(`index.WhyChooseRWAdescription`)}
                        </div>
                        <div className="mt-[80px] flex grid grid-cols-1 md:grid-cols-2 md:gap-10">
                            {[
                                {
                                    imgSrc: '/assets/images/flow1.png',
                                },
                                {
                                    imgSrc: '/assets/images/flow2.png',
                                },
                                {
                                    imgSrc: '/assets/images/flow3.png',
                                },
                                {
                                    imgSrc: '/assets/images/flow4.png',
                                },
                            ].map((item, index) => {
                                const { imgSrc } = item
                                return (
                                    <div key={index} className="flex gap-6 border-t-1 border-[#899095] py-[20px]">
                                        <div className="text-[10px] text-[#fff]">0{index + 1}</div>
                                        <div className="relative top-[6px] mx-[30px] w-[64px]">
                                            <img className="block h-[64px] w-[64px]" src={imgSrc} />
                                        </div>
                                        <div className="flex-1 text-[#fff]">
                                            <div className="text-[22px]">
                                                {t(`index.whyInvestRwaCard.${index}.title`)}

                                               
                                            </div>
                                            <div className="mt-[15px] text-[16px] text-[#899095]">
                                                {t(`index.whyInvestRwaCard.${index}.describe`)}
                                                
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </QueueAnimation> */}
                <div className="mt-[102px]">
                    <RWA />
                </div>
                <QueueAnimation id="HarbourX" className="box-border flex min-h-[100dvh] items-center justify-between pt-[88px]">
                    <div className="flex-1">
                        <div className="flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                            <div className="flex-1">
                                <div className="flex w-[88px] items-center justify-between bg-[#f5f5f7] py-[10px] pr-[7px] pl-[12px] text-[10px] text-[#1d1d1f]">
                                    {/* 路劲 */}
                                    {t(`index.path`)}

                                    <Icon icon="uil:arrow-right" width="15" height="15" style={{ color: '#dddeea' }} />
                                </div>
                            </div>

                            <div className="mx-auto mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                                <div className="text-[45px] text-[#d1d1d1] md:h-[70px] md:text-[64px]">
                                    {/* 为什么要选择 */}
                                    {t(`index.whyChoose`)}
                                </div>
                                <div className="text-[45px] text-[#d1d1d1] md:h-[70px] md:text-[64px]">HarbourX</div>
                            </div>
                        </div>
                        <div className="mt-[80px] flex grid grid-cols-1 px-[15px] md:grid-cols-2 md:gap-6">
                            {[
                                {
                                    imgSrc: '/assets/images/synergy1.png',
                                },
                                {
                                    imgSrc: '/assets/images/synergy2.png',
                                },
                            ].map((item, index) => {
                                const { imgSrc } = item
                                return (
                                    <div key={index} className="flex gap-6 border-t-1 border-[#dddeea] py-[20px]">
                                        <div className="text-[10px] text-[#dddeea]">0{index + 1}</div>
                                        <div className="relative top-[6px] h-[64px] w-[64px] md:mr-[59px] md:ml-[76px]">
                                            {/* <img src={imgSrc} /> */}
                                            <img className="block h-[64px] w-[64px]" src={imgSrc} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-[22px] text-[#18181b]">
                                                {t(`index.harbourXCard.${index}.title`)}
                                                {/* 提升资产流动性 */}
                                            </div>
                                            <div className="mt-[15px] pr-[50px] text-[14px] text-[#6a6875]">
                                                {t(`index.harbourXCard.${index}.describe`)}
                                                {/* 把本来难以交易的资产（如艺术品、债权）变成可在链上分割、交易的数字资产，提高流动性。 */}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                            {/* <div className="flex gap-6 border-t-1 border-[#dddeea] py-[20px]">
                    <div className="text-[12px] text-[#dddeea]">01</div>
                    <div className="relative top-[6px]">
                        <svg width="82" height="82" viewBox="0 0 82 82" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M29 39V47.0001M52.9999 35V43M51.0001 25C55.8973 25 58.5463 25.7495 59.8642 26.3309C60.0397 26.4083 60.1276 26.447 60.3808 26.6887C60.5326 26.8336 60.8098 27.2588 60.8812 27.4562C61 27.7855 61 27.9655 61 28.3255V49.8222C61 51.6399 61 52.5486 60.7276 53.0157C60.4501 53.4909 60.1828 53.7117 59.6638 53.8944C59.1538 54.0738 58.1239 53.8761 56.0644 53.4804C54.6229 53.2032 52.9132 53.0001 51.0001 53.0001C45 53.0001 39 57 31 57C26.1026 57 23.4538 56.2506 22.1358 55.6692C21.9603 55.5918 21.8725 55.5531 21.6192 55.3113C21.4674 55.1664 21.1903 54.7413 21.119 54.5439C21 54.2145 21 54.0345 21 53.6745V32.1777C21 30.3602 21 29.4514 21.2726 28.9843C21.5498 28.5091 21.8172 28.2882 22.3361 28.1056C22.8463 27.9261 23.8761 28.124 25.9357 28.5197C27.3773 28.7967 29.087 29 31 29C37 29 43 25 51.0001 25Z"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path opacity="0.5" d="M17 1H1V17" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M65 1H81V17" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M17 81H1V65" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M65 81H81V65" stroke="#DDDEEA" />
                            <path
                                d="M41 45.9999C43.7615 45.9999 46 43.7614 46 41C46 38.2386 43.7615 36 41 36C38.2386 36 36 38.2386 36 41C36 43.7614 38.2386 45.9999 41 45.9999Z"
                                fill="#0088FF"
                                fillOpacity="0.2"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <div className=" ">
                        <div className="text-[22px] text-[#18181b]">提升资产流动性</div>
                        <div className="mt-[15px] text-[14px] text-[#6a6875]">
                            把本来难以交易的资产（如艺术品、债权）变成可在链上分割、交易的数字资产，提高流动性。
                        </div>
                    </div>
                </div>
                <div className="flex gap-6 border-t-1 border-[#dddeea] py-[20px]">
                    <div className="text-[12px] text-[#dddeea]">01</div>
                    <div className="relative top-[6px]">
                        <svg width="82" height="82" viewBox="0 0 82 82" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M29 39V47.0001M52.9999 35V43M51.0001 25C55.8973 25 58.5463 25.7495 59.8642 26.3309C60.0397 26.4083 60.1276 26.447 60.3808 26.6887C60.5326 26.8336 60.8098 27.2588 60.8812 27.4562C61 27.7855 61 27.9655 61 28.3255V49.8222C61 51.6399 61 52.5486 60.7276 53.0157C60.4501 53.4909 60.1828 53.7117 59.6638 53.8944C59.1538 54.0738 58.1239 53.8761 56.0644 53.4804C54.6229 53.2032 52.9132 53.0001 51.0001 53.0001C45 53.0001 39 57 31 57C26.1026 57 23.4538 56.2506 22.1358 55.6692C21.9603 55.5918 21.8725 55.5531 21.6192 55.3113C21.4674 55.1664 21.1903 54.7413 21.119 54.5439C21 54.2145 21 54.0345 21 53.6745V32.1777C21 30.3602 21 29.4514 21.2726 28.9843C21.5498 28.5091 21.8172 28.2882 22.3361 28.1056C22.8463 27.9261 23.8761 28.124 25.9357 28.5197C27.3773 28.7967 29.087 29 31 29C37 29 43 25 51.0001 25Z"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path opacity="0.5" d="M17 1H1V17" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M65 1H81V17" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M17 81H1V65" stroke="#DDDEEA" />
                            <path opacity="0.5" d="M65 81H81V65" stroke="#DDDEEA" />
                            <path
                                d="M41 45.9999C43.7615 45.9999 46 43.7614 46 41C46 38.2386 43.7615 36 41 36C38.2386 36 36 38.2386 36 41C36 43.7614 38.2386 45.9999 41 45.9999Z"
                                fill="#0088FF"
                                fillOpacity="0.2"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <div className=" ">
                        <div className="text-[22px] text-[#18181b]">提升资产流动性</div>
                        <div className="mt-[15px] text-[14px] text-[#6a6875]">
                            把本来难以交易的资产（如艺术品、债权）变成可在链上分割、交易的数字资产，提高流动性。
                        </div>
                    </div>
                </div> */}
                        </div>
                    </div>
                </QueueAnimation>
                <QueueAnimation id="applicationScenarios" className="box-border min-h-[100dvh] pt-[88px]">
                    <div>
                        <div className="text-center text-[40px] text-[#d1d1d1]">
                            {/* 应用场景 */}

                            {t(`index.applicationScenarios`)}
                        </div>
                    </div>

                    <div className="relative box-content w-[calc(100%-32px)] pr-[16px] pl-[16px]">
                        <ApplicationScenarios />
                    </div>
                </QueueAnimation>
                <QueueAnimation id="Safety" className="box-border flex min-h-[100dvh] items-center justify-between pt-[88px]">
                    <div className="flex-1">
                        <div className="text-center text-[40px] text-[#d1d1d1]">
                            {/* 安全合规 */}

                            {t(`index.safetyCompliance`)}
                        </div>

                        <div className="mt-[50px] flex grid grid-cols-1 px-[15px] md:grid-cols-2 md:gap-6">
                            {[
                                {
                                    imgSrc: '/assets/images/safetyRegulations1.png',
                                },
                                { imgSrc: '/assets/images/safetyRegulations2.png' },
                                { imgSrc: '/assets/images/safetyRegulations3.png' },
                                { imgSrc: '/assets/images/safetyRegulations4.png' },
                            ].map((item, index) => {
                                const { imgSrc } = item
                                return (
                                    <div key={index} className="flex gap-6 border-t-1 border-[#dddeea] py-[20px]">
                                        <div className="relative top-[6px] text-[10px] text-[#dddeea]">0{index + 1}</div>
                                        <div className="relative top-[6px] w-[64px] md:mr-[59px] md:ml-[76px]">
                                            <img className="block h-[64px] w-[64px]" src={imgSrc} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-[22px] text-[#18181b]">{t(`index.safetyComplianceCard.${index}.title`)}</div>
                                            <div className="mt-[15px] box-border pr-[50px] text-[16px] text-[#6a6875]">
                                                {t(`index.safetyComplianceCard.${index}.description`)}
                                                {/* 把本来难以交易的资产（如艺术品、债权）变成可在链上分割、交易的数字资产，提高流动性。 */}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </QueueAnimation>
                <ScrollBgColor colors={['#fff', '#f5f5f7']} positions={[4551.5, 4551.5 + 1000]}>
                    <QueueAnimation id="partner" className="box-border flex min-h-[100dvh] items-center justify-between py-[88px]">
                        <div className="flex-1">
                            <div className="box-border flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                                <div className="flex-1">
                                    <div className="flex w-[88px] items-center justify-between bg-[#fff] py-[10px] pr-[7px] pl-[12px] text-[10px] text-[#1d1d1f]">
                                        {/* 共赢  */}
                                        {t(`index.winWin`)}

                                        <Icon icon="uil:arrow-right" width="15" height="15" style={{ color: '#dddeea' }} />
                                    </div>
                                </div>

                                <div className="mx-auto mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                                    <div className="h-[70px] text-[45px] text-[#d1d1d1] md:text-[64px]">
                                        {/* 生态 */}
                                        {t(`index.zoology`)}
                                    </div>
                                    <div className="h-[70px] text-[45px] text-[#d1d1d1] md:text-[64px]">
                                        {/* 合作伙伴 */}

                                        {t(`index.partner`)}
                                    </div>
                                </div>
                            </div>

                            <div className="box-border flex grid grid-cols-1 items-center justify-between px-[15px] md:grid-cols-2">
                                <div className="flex-1"></div>

                                <div className="mx-auto mt-[20px] flex-1 flex-col text-center md:mx-0 md:mt-0 md:text-left">
                                    <div className="mt-[30px] box-border px-[20px] text-[16px] text-[#6a6875] md:mt-[52px] md:px-0">
                                        {t(`index.zoologyDescription`)}
                                        {/* 链接现实资产与链上价值，共筑 RWA 新生态。 */}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-[64px] px-[15px]">
                                <Logos />
                            </div>
                        </div>
                    </QueueAnimation>
                </ScrollBgColor>
                {false ? (
                    <QueueAnimation id="news" className="box-border flex min-h-[100dvh] items-center justify-between pt-[88px]">
                        <div className="flex-1">
                            <div className="text-center text-[#d1d1d1] md:text-[40px]">
                                {/* 新闻资讯  */}
                                {t(`index.newsInquiry`)}
                            </div>

                            <div className="lsg:grid-cols-3 mt-[50px] flex grid grid-cols-1 px-[15px] md:grid-cols-2 md:gap-6">
                                {data.map(
                                    (
                                        item: {
                                            title: string
                                            id: string
                                            createdAt: string
                                            cover_url: string
                                        },
                                        index: number,
                                    ) => {
                                        const { title, createdAt, id, cover_url } = item

                                        return (
                                            <Link
                                                href={`/news-details/${id}`}
                                                key={index}
                                                className="group cursor-pointer transition-all duration-300 ease-in-out"
                                            >
                                                <div className="relative overflow-hidden">
                                                    <div className="absolute top-[16px] left-[16px] z-2 bg-[#f5f5f7] px-[10px] py-[5px] text-center text-[12px] text-[#8b8b8d]">
                                                        {t('index.dynamicState')}
                                                    </div>
                                                    <img
                                                        className="lsg:max-w-2xl w-full transition-all duration-300 duration-500 ease-in-out group-hover:scale-105"
                                                        src={cover_url}
                                                    />
                                                </div>
                                                <div className="mt-[45px] flex items-center justify-between">
                                                    <div className="mr-[10px] text-[16px] font-semibold">{title}</div>
                                                    <div className="w-[50px]">
                                                        <svg
                                                            fill="currentColor"
                                                            // className="mr-[15px] cursor-pointer text-[#DDDEEA] hover:text-[#1D1D1F]"
                                                            className="rotate-180 transform text-[24px] text-[#696875] transition-all duration-300 duration-1000 ease-in-out group-hover:translate-x-4"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="30"
                                                            height="30"
                                                            viewBox="0 0 256 256"
                                                            // onClick={() => {
                                                            //     console.log(swiperRef)
                                                            //     swiperRef.current?.slidePrev()
                                                            // }}
                                                        >
                                                            <path
                                                                d="M220 128a4 4 0 0 1-4 4H49.66l65.17 65.17a4 4 0 0 1-5.66 5.66l-72-72a4 4 0 0 1 0-5.66l72-72a4 4 0 0 1 5.66 5.66L49.66 124H216a4 4 0 0 1 4 4"
                                                                strokeWidth="6.5"
                                                            />
                                                        </svg>
                                                    </div>
                                                </div>

                                                <div className="mt-[20px] flex border-t-1 border-[#dddeea] py-[20px]">
                                                    <svg
                                                        className="relative top-[3px]"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 16 16"
                                                        fill="none"
                                                    >
                                                        <path
                                                            d="M7.99997 0C3.5819 0 0 3.5819 0 7.99997C0 12.4181 3.5819 16 7.99997 16C12.418 16 16 12.4181 16 7.99997C16 3.5819 12.4181 0 7.99997 0ZM11.6923 9.23075H7.99997C7.83677 9.23075 7.68027 9.16588 7.56483 9.05054C7.44946 8.93514 7.38459 8.77857 7.38459 8.61537V3.07694C7.38459 2.91371 7.44946 2.75721 7.56483 2.64177C7.68027 2.52639 7.83677 2.46153 7.99997 2.46153C8.1632 2.46153 8.31973 2.52639 8.43514 2.64177C8.55051 2.75721 8.61537 2.91371 8.61537 3.07694V7.99997H11.6923C11.8555 7.99997 12.012 8.06483 12.1274 8.1802C12.2428 8.29565 12.3077 8.45218 12.3077 8.61537C12.3077 8.77857 12.2428 8.93514 12.1274 9.05054C12.012 9.16588 11.8555 9.23075 11.6923 9.23075Z"
                                                            fill="#18181B"
                                                            fillOpacity="0.2"
                                                        />
                                                    </svg>
                                                    <span className="ml-[10px] text-[#d1d1d1]">
                                                        <span>{dayjs(createdAt).format(t('common.date'))}</span>
                                                    </span>
                                                </div>
                                            </Link>
                                        )
                                    },
                                )}
                            </div>

                            <Link href={'/news-information'}>
                                <div className="mt-[50px] flex cursor-pointer items-center justify-center">
                                    <div className="bg-[#f5f5f7] px-[30px] py-[10px] text-[14px]">{t(`index.moreInformation`)}</div>
                                </div>
                            </Link>
                        </div>
                    </QueueAnimation>
                ) : null}
                <QueueAnimation
                    id="contact"
                    className="mt-[80px] flex items-center justify-center bg-[#0088ff] bg-[url('/assets/images/logo1.png')] bg-contain bg-[right_2rem_center] bg-no-repeat py-[100px]"
                >
                    <div className="mx-[auto] inline-block md:ml-[100px]">
                        <div className="text-[40px] text-[#fff] md:text-[64px]">
                            {/* 准备好让您的资产 */}

                            {t(`index.yourAssets`)}
                        </div>
                        <div className="text-[40px] text-[#fff] md:text-[64px]">
                            {/* 上链了吗？ */}
                            {t(`index.onChain`)}
                        </div>
                        <div className="text-[#fff]">
                            {/* HarbourX 是专业的现实世界资产代币化平台。 */}
                            {t(`index.harbourxDescription`)}
                        </div>

                        <Link
                            // onClick={() => {
                            //     setOpen(true)
                            // }}
                            href="/contact-us"
                            className={`mt-[30px] inline-block h-[64px] w-[184px] cursor-pointer rounded-full border-1 border-[#fff] text-center text-[16px] leading-[64px] ${lng === 'en' ? 'tracking-[0px]' : 'tracking-[8px]'} text-[#fff] transition-all duration-300 ease-in-out hover:bg-[#fff] hover:text-[#696875] md:mt-[50px]`}
                        >
                            {t('index.contactUs')}
                        </Link>
                    </div>
                </QueueAnimation>
            </div>

            <Footer />
        </div>
    )
}
