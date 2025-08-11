import { IonAccordion, IonAccordionGroup, IonActionSheet, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { addOutline, pencilOutline, timeOutline, trashOutline } from 'ionicons/icons';
import { useHistory } from 'react-router';
import './Tab1.css';

const Tab1: React.FC = () => {

  const history = useHistory();

  return (
    <IonPage>
      <IonHeader className='ion-no-border'>
        <IonToolbar>
          <IonTitle>Cuarta Convención</IonTitle>
          <IonButtons slot='end'>
            <IonButton color={"primary"} id="open-action-sheet">
              <IonIcon icon={addOutline} slot='start' />
              <IonLabel>
                Nuevo
              </IonLabel>
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent color={"light"}>

        <IonAccordionGroup className='accordion-group'>
          <IonAccordion value="first">
            <IonItem slot="header">
              <IonLabel>Viernes 15 de agosto</IonLabel>
            </IonItem>
            <div className="bg-item" slot="content">
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle className='card-title'>Check In Hotel</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonItem lines='none'>
                    <IonIcon icon={timeOutline} slot='start' color='primary' />
                    <IonLabel>6:00pm</IonLabel>
                  </IonItem>
                  <IonItem lines='none'>
                    <IonButtons slot='end'>
                      <IonButton color={'danger'}>
                        <IonIcon icon={trashOutline} slot='start' />
                        <IonLabel>Eliminar</IonLabel>
                      </IonButton>
                      <IonButton color={'primary'}>
                        <IonIcon icon={pencilOutline} slot='start' />
                        <IonLabel>Editar</IonLabel>
                      </IonButton>
                    </IonButtons>
                  </IonItem>
                </IonCardContent>
              </IonCard>
            </div>
          </IonAccordion>
          <IonAccordion value="second">
            <IonItem slot="header">
              <IonLabel>Sábado 16 de agosto</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              Second Content
            </div>
          </IonAccordion>
          <IonAccordion value="third">
            <IonItem slot="header">
              <IonLabel>Domingo 17 de agosto</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              Third Content
            </div>
          </IonAccordion>
        </IonAccordionGroup>


        <IonActionSheet
        trigger="open-action-sheet"
        header="Agregar nuevo"
        buttons={[
          {
            text: 'Día',
            data: {
              action: 'day'
            },
          },
          {
            text: 'Evento',
            data: {
              action: 'event',
            },
          },
          {
            text: 'Cancelar',
            role: 'cancel',
            data: {
              action: 'cancel',
            },
          },
        ]}
        onDidDismiss={({detail}) => {
          if (detail.data.action == 'day') {
            history.push('/new-day')
          }
        }}
      ></IonActionSheet>

      </IonContent>
    </IonPage>
  );
};

export default Tab1;
