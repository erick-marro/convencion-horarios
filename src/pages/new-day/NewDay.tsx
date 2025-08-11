import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonInput, IonItem, IonList, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import { chevronBackOutline } from "ionicons/icons";
import './NewDay.css'

export default function NewDay() {
    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonButton routerLink="/tab1">
                            <IonIcon icon={chevronBackOutline} slot="icon-only" />
                        </IonButton>
                    </IonButtons>
                    <IonTitle>Agregar día</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent color={'light'}>
                <br /><br />
                <form className="new-day-form">
                    <IonInput
                        label="Día"
                        labelPlacement="floating"
                        type="text"
                        placeholder="Ej. Lunes 18 de agosto"
                        fill="outline" />
                    <div className="form-buttons">
                        <IonButton color={'primary'} expand="block">
                            Guardar
                        </IonButton>
                        <IonButton fill="clear" color={'danger'} expand="block">
                            Cancelar
                        </IonButton>
                    </div>
                </form>
            </IonContent>
        </IonPage>
    )
}